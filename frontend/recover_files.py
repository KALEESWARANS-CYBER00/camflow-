import json
import re
import os

log_path = '/home/cyber-analyst/.gemini/antigravity/brain/ca619cfe-558c-49c3-949a-38a4535d1b77/.system_generated/logs/overview.txt'

def process_logs():
    restored = set()
    with open(log_path, 'r') as f:
        for line in f:
            # Strip line number prefix
            line = re.sub(r'^\d+:\s*', '', line.strip())
            try:
                data = json.loads(line)
            except:
                continue
                
            if 'tool_calls' in data:
                for tool in data['tool_calls']:
                    name = tool['name']
                    args = tool.get('args', {})
                    
                    if name == 'replace_file_content':
                        target = args.get('TargetFile')
                        if target:
                            target = target.strip('"')
                            # Use relative path for safety
                            rel_target = target.replace('/home/cyber-analyst/Project.me/camflow-/frontend/', '')
                            if str(args.get('StartLine')).strip('"') == '1':
                                content = args.get('ReplacementContent', '')
                                content = content.strip('"')
                                content = content.replace('\\n', '\n').replace('\\"', '"').replace('\\\\', '\\')
                                # Only keep the latest one
                                with open(rel_target, 'w') as out:
                                    out.write(content)
                                restored.add(rel_target)
                            
                            # Note: there was an index.css update in the logs using replace_file_content!
                            # Let's apply it if it's index.css and not full file.
                            if 'index.css' in rel_target and str(args.get('StartLine')).strip('"') != '1':
                                pass # I'll handle index.css manually if needed
                    
                    elif name == 'run_command':
                        cmd = args.get('CommandLine', '')
                        if 'cat << \\\'EOF\\\' > index.css.new' in cmd or 'cat << \'EOF\' > index.css.new' in cmd:
                            try:
                                content = cmd.split("cat << 'EOF' > index.css.new\\n")[1].split("\\nEOF")[0]
                                content = content.replace('\\n', '\n').replace('\\"', '"').replace('\\\\', '\\')
                                with open('src/index.css', 'w') as out:
                                    out.write(content)
                                restored.add('src/index.css')
                            except:
                                pass
                        elif 'echo \\\'\\n*, ::before, ::after {\\n  border-color: var(--border);\\n}\\\' >> src/index.css' in cmd:
                            with open('src/index.css', 'a') as out:
                                out.write('\n*, ::before, ::after {\n  border-color: var(--border);\n}\n')

    print("Restored files:", restored)

if __name__ == '__main__':
    process_logs()
