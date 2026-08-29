import json
import re

with open('/home/cyber-analyst/.gemini/antigravity/brain/ca619cfe-558c-49c3-949a-38a4535d1b77/.system_generated/logs/overview.txt', 'r') as f:
    for line in f:
        # Strip the line number from the beginning
        line = re.sub(r'^\d+:\s*', '', line.strip())
        try:
            data = json.loads(line)
            if data.get('step_index') == 181:
                cmd = data['tool_calls'][0]['args']['CommandLine']
                # Extract content between EOF markers
                content = cmd.split("cat << 'EOF' > index.css.new\\n")[1].split("\\nEOF")[0]
                content = content.replace('\\n', '\n')
                with open('src/index.css', 'w') as out:
                    out.write(content)
                print("Successfully extracted index.css!")
                break
        except Exception as e:
            continue
