import re, json

with open('lib/tools.ts', 'r') as f:
    content = f.read()

# Extract tools
tools_start = content.find('export const tools: Tool[] = [')
tools_end = content.find('\n];\n\n// ─────────────────────────────── Helpers')
tools_str = content[tools_start + len('export const tools: Tool[] = '):tools_end + 1]

# Remove comments
tools_str = re.sub(r'//.*$', '', tools_str, flags=re.MULTILINE)
tools_str = re.sub(r'/\*.*?\*/', '', tools_str, flags=re.DOTALL)

# Remove type annotations
tools_str = re.sub(r':\s*(CategoryId|string|number|boolean|ComponentType|React\.ReactNode|Tool|Category|BlogCategory|BlogPost|SiteSettings|BlogData)\b', '', tools_str)

# Remove `as const` or `as SomeType`
tools_str = re.sub(r'\s+as\s+\w+', '', tools_str)

# Quote ALL unquoted keys
def quote_keys(s):
    result = []
    i = 0
    in_string = False
    string_char = None
    while i < len(s):
        ch = s[i]
        if not in_string and ch in '"\'':
            in_string = True
            string_char = ch
            result.append(ch)
        elif in_string and ch == string_char:
            if i > 0 and s[i-1] == '\\':
                result.append(ch)
            else:
                in_string = False
                string_char = None
                result.append(ch)
        elif not in_string and re.match(r'[a-zA-Z_]', ch):
            j = i
            while j < len(s) and re.match(r'[a-zA-Z0-9_]', s[j]):
                j += 1
            word = s[i:j]
            k = j
            while k < len(s) and s[k] == ' ':
                k += 1
            if k < len(s) and s[k] == ':':
                result.append('"' + word + '"')
                i = j
                continue
            else:
                result.append(ch)
        else:
            result.append(ch)
        i += 1
    return ''.join(result)

tools_str = quote_keys(tools_str)

# Remove trailing commas before ] or }
tools_str = re.sub(r',\s*([}\]])', r'\1', tools_str)

# Write to temp file for inspection
with open('/tmp/tools_debug.json', 'w') as f:
    f.write(tools_str)

try:
    tools = json.loads(tools_str)
    print(f"Success! Tools: {len(tools)}")
except json.JSONDecodeError as e:
    print(f"JSON parse error: {e}")
    pos = e.pos
    print(f"Context around error (pos {pos}):")
    print(repr(tools_str[max(0,pos-200):pos+200]))
