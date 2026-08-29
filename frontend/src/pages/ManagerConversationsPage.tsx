import React, { useEffect, useState, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { chatApi, userApi } from '../services/api';
import { Conversation, ChatMessage, User } from '../types';
import {
  MessageSquare,
  Send,
  Paperclip,
  CheckCheck,
  Check,
  Building,
  BriefcaseBusiness,
  CalendarCheck,
  UserCheck,
  Search,
  Plus,
} from 'lucide-react';

export const ManagerConversationsPage: React.FC = () => {
  const { user: currentUser } = useAuth();
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activeConversation, setActiveConversation] = useState<Conversation | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState('');
  const [activeTab, setActiveTab] = useState<'TEAM' | 'RECRUITER'>('TEAM');

  // Business Context Attachment selector state
  const [showAttachMenu, setShowAttachMenu] = useState(false);
  const [selectedEntity, setSelectedEntity] = useState<{
    entityType: 'JOB' | 'COMPANY' | 'DRIVE' | 'CANDIDATE';
    entityId: string;
    entityTitle: string;
    entitySubtext: string;
  } | null>(null);

  const [assignedMembers, setAssignedMembers] = useState<User[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const fetchConversations = async () => {
    try {
      const res = activeTab === 'TEAM' ? await chatApi.getTeamConversations() : await chatApi.getRecruiterConversations();
      if (res.success && res.data) {
        setConversations(res.data);
        if (!activeConversation && res.data.length > 0) {
          setActiveConversation(res.data[0]);
        }
      }
    } catch (err) {
      console.error('Failed to fetch conversations', err);
    }
  };

  useEffect(() => {
    fetchConversations();
    if (currentUser?.organizationId) {
      userApi.getUsersByOrg(currentUser.organizationId).then((res) => {
        if (res.success && res.data) {
          setAssignedMembers(res.data.filter((u) => u.role === 'ORG_MEMBER'));
        }
      });
    }
  }, [activeTab]);

  useEffect(() => {
    if (activeConversation) {
      chatApi.getMessages(activeConversation.id).then((res) => {
        if (res.success && res.data) {
          setMessages(res.data);
          chatApi.markAsRead(activeConversation.id);
        }
      });
    }
  }, [activeConversation]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if ((!inputText.trim() && !selectedEntity) || !activeConversation) return;

    try {
      const payload = {
        conversationId: activeConversation.id,
        content: inputText.trim() || `[Referenced ${selectedEntity?.entityType}: ${selectedEntity?.entityTitle}]`,
        entityType: selectedEntity?.entityType,
        entityId: selectedEntity?.entityId,
        entityTitle: selectedEntity?.entityTitle,
        entitySubtext: selectedEntity?.entitySubtext,
      };

      const res = await chatApi.sendMessage(payload);
      if (res.success && res.data) {
        setMessages((prev) => [...prev, res.data!]);
        setInputText('');
        setSelectedEntity(null);
        setShowAttachMenu(false);
        fetchConversations();
      }
    } catch (err) {
      console.error('Send message failed', err);
    }
  };

  const handleStartMemberChat = async (member: User) => {
    try {
      const res = await chatApi.startTeamConversation(member.id);
      if (res.success && res.data) {
        setActiveConversation(res.data);
        fetchConversations();
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="page-wrapper" style={{ height: 'calc(100vh - 100px)', display: 'flex', flexDirection: 'column' }}>
      {/* Top Banner */}
      <div style={{ marginBottom: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <MessageSquare size={20} color="var(--camflow-autumn)" />
            <h1 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--camflow-ink)', margin: 0 }}>
              Team & Recruiter Communications Center
            </h1>
          </div>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
            WebSocket & Business-Context Linked Messaging
          </span>
        </div>
      </div>

      {/* Main Split Interface */}
      <div style={{ flex: 1, display: 'flex', background: '#ffffff', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-sm)', overflow: 'hidden' }}>
        {/* Left Pane: Conversation List */}
        <div style={{ width: '320px', borderRight: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column', background: '#f8fafc' }}>
          {/* Sub Tab Selection */}
          <div style={{ display: 'flex', borderBottom: '1px solid var(--border-color)', background: '#ffffff' }}>
            <button
              onClick={() => setActiveTab('TEAM')}
              style={{ flex: 1, padding: '0.75rem', background: 'transparent', border: 'none', borderBottom: activeTab === 'TEAM' ? '2.5px solid var(--camflow-orange)' : '2.5px solid transparent', fontWeight: activeTab === 'TEAM' ? 800 : 600, fontSize: '0.85rem', color: activeTab === 'TEAM' ? 'var(--camflow-ink)' : 'var(--text-secondary)', cursor: 'pointer' }}
            >
              Team Chat ({conversations.length})
            </button>
            <button
              onClick={() => setActiveTab('RECRUITER')}
              style={{ flex: 1, padding: '0.75rem', background: 'transparent', border: 'none', borderBottom: activeTab === 'RECRUITER' ? '2.5px solid var(--camflow-orange)' : '2.5px solid transparent', fontWeight: activeTab === 'RECRUITER' ? 800 : 600, fontSize: '0.85rem', color: activeTab === 'RECRUITER' ? 'var(--camflow-ink)' : 'var(--text-secondary)', cursor: 'pointer' }}
            >
              Recruiter Chat
            </button>
          </div>

          {/* Quick Start Chat Dropdown */}
          <div style={{ padding: '0.75rem', borderBottom: '1px solid var(--border-color)' }}>
            <span style={{ fontSize: '0.725rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 800 }}>Start Team Conversation</span>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginTop: '0.4rem' }}>
              {assignedMembers.map((m) => (
                <button
                  key={m.id}
                  onClick={() => handleStartMemberChat(m)}
                  style={{ fontSize: '0.725rem', background: '#ffffff', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-sm)', padding: '0.2rem 0.45rem', cursor: 'pointer', fontWeight: 600, color: 'var(--camflow-ink)' }}
                >
                  + {m.email.split('@')[0]}
                </button>
              ))}
            </div>
          </div>

          {/* Conversation List Items */}
          <div style={{ flex: 1, overflowY: 'auto' }}>
            {conversations.length === 0 ? (
              <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                No active conversations. Start a chat with an assigned team member.
              </div>
            ) : (
              conversations.map((c) => {
                const isActive = activeConversation?.id === c.id;
                return (
                  <div
                    key={c.id}
                    onClick={() => setActiveConversation(c)}
                    style={{
                      padding: '0.85rem 1rem',
                      borderBottom: '1px solid #f1f5f9',
                      background: isActive ? '#ffffff' : 'transparent',
                      borderLeft: isActive ? '3.5px solid var(--camflow-orange)' : '3.5px solid transparent',
                      cursor: 'pointer',
                      transition: 'all 0.15s ease',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.2rem' }}>
                      <strong style={{ fontSize: '0.875rem', color: 'var(--camflow-ink)' }}>{c.participantEmail}</strong>
                      <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                        {new Date(c.lastMessageTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {c.lastMessage}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Right Pane: Chat Window */}
        {activeConversation ? (
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', background: '#ffffff' }}>
            {/* Header */}
            <div style={{ padding: '0.85rem 1.25rem', borderBottom: '1px solid var(--border-color)', background: '#f8fafc', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <strong style={{ fontSize: '0.95rem', color: 'var(--camflow-ink)' }}>{activeConversation.participantEmail}</strong>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Placement Operational Conversation Thread</div>
              </div>
              <span className="role-badge" style={{ background: 'rgba(232, 93, 4, 0.08)', color: 'var(--camflow-autumn)' }}>
                {activeConversation.conversationType} THREAD
              </span>
            </div>

            {/* Message Stream */}
            <div style={{ flex: 1, padding: '1.25rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '0.85rem', background: '#fafafa' }}>
              {messages.length === 0 ? (
                <div style={{ textAlign: 'center', color: 'var(--text-muted)', marginTop: '3rem', fontSize: '0.85rem' }}>
                  No messages yet. Send a message or attach a job reference below.
                </div>
              ) : (
                messages.map((m) => {
                  const isMe = m.senderId === currentUser?.id;
                  return (
                    <div
                      key={m.id}
                      style={{
                        alignSelf: isMe ? 'flex-end' : 'flex-start',
                        maxWidth: '75%',
                      }}
                    >
                      <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: '0.2rem', textAlign: isMe ? 'right' : 'left' }}>
                        {m.senderEmail} · {new Date(m.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </div>

                      {/* Business Entity Reference Card */}
                      {m.entityType && (
                        <div style={{ background: '#03071E', color: '#ffffff', borderRadius: 'var(--radius-md)', padding: '0.65rem 0.85rem', marginBottom: '0.35rem', borderLeft: '3px solid var(--camflow-orange)', fontSize: '0.825rem' }}>
                          <div style={{ fontSize: '0.7rem', color: 'var(--camflow-orange)', textTransform: 'uppercase', fontWeight: 800 }}>
                            Referenced {m.entityType}
                          </div>
                          <strong style={{ fontSize: '0.9rem' }}>{m.entityTitle}</strong>
                          {m.entitySubtext && <div style={{ fontSize: '0.775rem', opacity: 0.8 }}>{m.entitySubtext}</div>}
                        </div>
                      )}

                      <div
                        style={{
                          background: isMe ? 'var(--camflow-ink)' : '#ffffff',
                          color: isMe ? '#ffffff' : 'var(--camflow-ink)',
                          padding: '0.75rem 1rem',
                          borderRadius: 'var(--radius-md)',
                          boxShadow: 'var(--shadow-sm)',
                          border: isMe ? 'none' : '1px solid var(--border-color)',
                          fontSize: '0.875rem',
                          lineHeight: '1.4',
                        }}
                      >
                        {m.content}
                      </div>

                      <div style={{ fontSize: '0.675rem', color: 'var(--text-muted)', marginTop: '0.15rem', textAlign: 'right', display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '0.2rem' }}>
                        {isMe && (m.read ? <CheckCheck size={13} color="#059669" /> : <Check size={13} />)}
                      </div>
                    </div>
                  );
                })
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Composer */}
            <form onSubmit={handleSendMessage} style={{ padding: '0.85rem 1.25rem', borderTop: '1px solid var(--border-color)', background: '#ffffff' }}>
              {/* Selected Entity Badge preview */}
              {selectedEntity && (
                <div style={{ background: '#f6f8fa', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-sm)', padding: '0.35rem 0.65rem', marginBottom: '0.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.775rem' }}>
                  <span>
                    Attached <strong>{selectedEntity.entityType}</strong>: {selectedEntity.entityTitle}
                  </span>
                  <button type="button" onClick={() => setSelectedEntity(null)} style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}>×</button>
                </div>
              )}

              <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                <div style={{ position: 'relative' }}>
                  <button
                    type="button"
                    onClick={() => setShowAttachMenu(!showAttachMenu)}
                    className="btn btn-secondary btn-sm"
                    style={{ padding: '0.5rem' }}
                    title="Attach Business Entity Reference"
                  >
                    <Paperclip size={16} />
                  </button>

                  {/* Attachment Dropdown */}
                  {showAttachMenu && (
                    <div style={{ position: 'absolute', bottom: '120%', left: 0, background: '#ffffff', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-lg)', padding: '0.5rem', width: '220px', zIndex: 10 }}>
                      <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 800, textTransform: 'uppercase', marginBottom: '0.35rem' }}>Attach Reference</div>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedEntity({
                            entityType: 'JOB',
                            entityId: 'job-101',
                            entityTitle: 'Software Engineer — Zeta',
                            entitySubtext: 'CTC: ₹14.0 LPA',
                          });
                          setShowAttachMenu(false);
                        }}
                        style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', width: '100%', padding: '0.4rem', background: 'transparent', border: 'none', fontSize: '0.8rem', textAlign: 'left', cursor: 'pointer', borderRadius: 'var(--radius-sm)' }}
                      >
                        <BriefcaseBusiness size={14} color="var(--camflow-autumn)" /> Job Posting
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedEntity({
                            entityType: 'COMPANY',
                            entityId: 'comp-202',
                            entityTitle: 'Zeta Suite Inc.',
                            entitySubtext: 'Industry: FinTech',
                          });
                          setShowAttachMenu(false);
                        }}
                        style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', width: '100%', padding: '0.4rem', background: 'transparent', border: 'none', fontSize: '0.8rem', textAlign: 'left', cursor: 'pointer', borderRadius: 'var(--radius-sm)' }}
                      >
                        <Building size={14} color="var(--camflow-ink)" /> Company Profile
                      </button>
                    </div>
                  )}
                </div>

                <input
                  type="text"
                  placeholder="Type message or clarification notes..."
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  style={{ flex: 1, padding: '0.55rem 0.85rem', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', outline: 'none', fontSize: '0.875rem' }}
                />

                <button type="submit" className="btn btn-primary btn-sm" style={{ gap: '0.3rem' }}>
                  <Send size={14} /> Send
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>
            Select a conversation from the left menu to open chat window.
          </div>
        )}
      </div>
    </div>
  );
};
