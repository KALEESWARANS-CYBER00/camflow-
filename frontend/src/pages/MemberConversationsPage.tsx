import React, { useEffect, useState, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { chatApi, userApi } from '../services/api';
import { Conversation, ChatMessage, User } from '../types';
import { MessageSquare, Send, CheckCheck, Check, UserCircle, AlertCircle, RefreshCw } from 'lucide-react';

export const MemberConversationsPage: React.FC = () => {
  const { user: currentUser } = useAuth();
  const [conversations, setConversations]           = useState<Conversation[]>([]);
  const [activeConversation, setActiveConversation] = useState<Conversation | null>(null);
  const [messages, setMessages]                     = useState<ChatMessage[]>([]);
  const [inputText, setInputText]                   = useState('');
  const [sending, setSending]                       = useState(false);
  const [manager, setManager]                       = useState<User | null>(null);
  const [loadingConvs, setLoadingConvs]             = useState(true);
  const [loadingMsgs, setLoadingMsgs]               = useState(false);
  const [error, setError]                           = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Fetch member's conversations (uses member userId to find TEAM conversations)
  const fetchConversations = async () => {
    setLoadingConvs(true);
    try {
      const res = await chatApi.getTeamConversations();
      if (res.success && res.data) {
        setConversations(res.data);
        if (res.data.length > 0 && !activeConversation) {
          setActiveConversation(res.data[0]);
        }
      }
    } catch {
      setError('Failed to load conversations.');
    }
    setLoadingConvs(false);
  };

  // Find the assigned manager from org users
  const fetchManager = async () => {
    if (!currentUser?.organizationId) return;
    try {
      const res = await userApi.getUsersByOrg(currentUser.organizationId);
      if (res.success && res.data) {
        const mgr = res.data.find(u => u.role === 'ORG_MANAGER');
        setManager(mgr || null);
      }
    } catch { /* silent */ }
  };

  useEffect(() => {
    fetchConversations();
    fetchManager();
  }, []);

  useEffect(() => {
    if (!activeConversation) return;
    setLoadingMsgs(true);
    chatApi.getMessages(activeConversation.id).then(res => {
      if (res.success && res.data) {
        setMessages(res.data);
        chatApi.markAsRead(activeConversation.id).catch(() => {});
      }
      setLoadingMsgs(false);
    });
  }, [activeConversation]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Member starts/opens conversation with their manager
  const handleStartManagerChat = async () => {
    if (!manager) return;
    try {
      const res = await chatApi.startTeamConversation(manager.id);
      if (res.success && res.data) {
        setActiveConversation(res.data);
        fetchConversations();
      }
    } catch {
      setError('Could not start conversation with manager. Please try again.');
    }
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || !activeConversation) return;
    setSending(true);
    try {
      const res = await chatApi.sendMessage({
        conversationId: activeConversation.id,
        content: inputText.trim(),
      });
      if (res.success && res.data) {
        setMessages(prev => [...prev, res.data!]);
        setInputText('');
        // Update conversation last message
        setConversations(prev =>
          prev.map(c => c.id === activeConversation.id
            ? { ...c, lastMessage: inputText.trim(), lastMessageTime: new Date().toISOString() }
            : c
          )
        );
      }
    } catch {
      setError('Failed to send message.');
    }
    setSending(false);
  };

  return (
    <div className="page-wrapper" style={{ height: 'calc(100vh - 100px)', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <div style={{ marginBottom: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <MessageSquare size={20} color="var(--camflow-autumn)" />
            <h1 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--camflow-ink)', margin: 0 }}>Team Conversations</h1>
          </div>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
            Direct messaging with your assigned manager
          </span>
        </div>
        {manager && conversations.length === 0 && !loadingConvs && (
          <button className="btn btn-primary" onClick={handleStartManagerChat} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <MessageSquare size={16} /> Start Chat with Manager
          </button>
        )}
      </div>

      {error && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', padding: '0.75rem 1rem', background: 'rgba(157,2,8,0.08)', borderRadius: '8px', marginBottom: '0.75rem', borderLeft: '3px solid var(--camflow-oxblood)' }}>
          <AlertCircle size={16} color="var(--camflow-oxblood)" />
          <span style={{ fontSize: '0.85rem', flex: 1 }}>{error}</span>
          <button onClick={() => setError('')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}>✕</button>
        </div>
      )}

      {/* Main Panel */}
      <div style={{ flex: 1, display: 'flex', background: '#fff', borderRadius: '14px', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-sm)', overflow: 'hidden' }}>

        {/* Left: Conversation List */}
        <div style={{ width: '280px', borderRight: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column', background: '#f8fafc' }}>
          <div style={{ padding: '0.85rem 1rem', borderBottom: '1px solid var(--border-color)', fontWeight: 700, fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
            Conversations
          </div>

          <div style={{ flex: 1, overflowY: 'auto' }}>
            {loadingConvs ? (
              <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.85rem' }}>Loading...</div>
            ) : conversations.length === 0 ? (
              <div style={{ padding: '2rem 1rem', textAlign: 'center' }}>
                <UserCircle size={40} style={{ color: 'var(--text-muted)', marginBottom: '0.75rem', opacity: 0.4 }} />
                <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                  {manager ? `No conversations yet. Start a chat with your manager.` : 'No manager assigned to your account yet.'}
                </p>
                {manager && (
                  <button className="btn btn-primary btn-sm" onClick={handleStartManagerChat}>
                    Chat with {manager.email.split('@')[0]}
                  </button>
                )}
              </div>
            ) : (
              conversations.map(c => {
                const isActive = activeConversation?.id === c.id;
                const unread = c.unreadCountParticipant ?? 0;
                return (
                  <div
                    key={c.id}
                    onClick={() => setActiveConversation(c)}
                    style={{
                      padding: '0.85rem 1rem', borderBottom: '1px solid #f1f5f9', cursor: 'pointer',
                      background: isActive ? '#fff' : 'transparent',
                      borderLeft: isActive ? '3px solid var(--camflow-autumn)' : '3px solid transparent',
                      transition: 'background 0.15s',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.2rem' }}>
                      <strong style={{ fontSize: '0.875rem', color: 'var(--camflow-ink)' }}>{c.participantEmail}</strong>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                        {unread > 0 && (
                          <span style={{ background: 'var(--camflow-autumn)', color: '#fff', fontSize: '0.65rem', fontWeight: 800, padding: '0.1rem 0.4rem', borderRadius: '999px' }}>
                            {unread}
                          </span>
                        )}
                        <span style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>
                          {c.lastMessageTime ? new Date(c.lastMessageTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : ''}
                        </span>
                      </div>
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {c.lastMessage}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Right: Chat Window */}
        {activeConversation ? (
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            {/* Chat Header */}
            <div style={{ padding: '0.85rem 1.25rem', borderBottom: '1px solid var(--border-color)', background: '#f8fafc', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <strong style={{ fontSize: '0.95rem', color: 'var(--camflow-ink)' }}>{activeConversation.participantEmail}</strong>
                <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>Placement Operations — Manager</div>
              </div>
              <span style={{ background: 'rgba(232,93,4,0.1)', color: 'var(--camflow-autumn)', padding: '0.2rem 0.65rem', borderRadius: '999px', fontSize: '0.7rem', fontWeight: 700 }}>
                TEAM THREAD
              </span>
            </div>

            {/* Messages */}
            <div style={{ flex: 1, padding: '1.25rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '0.85rem', background: '#fafafa' }}>
              {loadingMsgs ? (
                <div style={{ textAlign: 'center', color: 'var(--text-muted)', marginTop: '3rem', fontSize: '0.85rem' }}>Loading messages...</div>
              ) : messages.length === 0 ? (
                <div style={{ textAlign: 'center', color: 'var(--text-muted)', marginTop: '3rem', fontSize: '0.85rem' }}>
                  No messages yet. Send your first message below.
                </div>
              ) : (
                messages.map(m => {
                  const isMe = m.senderId === currentUser?.id;
                  return (
                    <div key={m.id} style={{ alignSelf: isMe ? 'flex-end' : 'flex-start', maxWidth: '72%' }}>
                      <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)', marginBottom: '0.2rem', textAlign: isMe ? 'right' : 'left' }}>
                        {isMe ? 'You' : m.senderEmail} · {new Date(m.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </div>
                      <div style={{
                        background: isMe ? 'var(--camflow-ink)' : '#fff',
                        color: isMe ? '#fff' : 'var(--camflow-ink)',
                        padding: '0.7rem 1rem', borderRadius: '12px',
                        boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
                        border: isMe ? 'none' : '1px solid var(--border-color)',
                        fontSize: '0.875rem', lineHeight: 1.45,
                      }}>
                        {m.content}
                      </div>
                      {isMe && (
                        <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)', marginTop: '0.15rem', textAlign: 'right', display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '0.2rem' }}>
                          {m.read ? <CheckCheck size={12} color="#059669" /> : <Check size={12} />}
                        </div>
                      )}
                    </div>
                  );
                })
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Composer */}
            <form onSubmit={handleSend} style={{ padding: '0.85rem 1.25rem', borderTop: '1px solid var(--border-color)', background: '#fff', display: 'flex', gap: '0.6rem', alignItems: 'center' }}>
              <input
                type="text"
                placeholder="Type a message..."
                value={inputText}
                onChange={e => setInputText(e.target.value)}
                style={{ flex: 1, padding: '0.6rem 0.9rem', border: '1px solid var(--border-color)', borderRadius: '10px', outline: 'none', fontSize: '0.875rem', background: '#f8fafc' }}
              />
              <button type="submit" className="btn btn-primary btn-sm" disabled={sending || !inputText.trim()} style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                <Send size={15} /> {sending ? 'Sending...' : 'Send'}
              </button>
            </form>
          </div>
        ) : (
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '1rem', color: 'var(--text-muted)' }}>
            <MessageSquare size={40} style={{ opacity: 0.3 }} />
            <p style={{ fontSize: '0.9rem' }}>Select a conversation or start a new one with your manager.</p>
            {manager && (
              <button className="btn btn-primary" onClick={handleStartManagerChat}>
                Start Chat with {manager.email.split('@')[0]}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
