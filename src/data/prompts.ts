export interface PromptVariable {
  key: string;
  label: string;
  placeholder: string;
}

export interface PromptTemplate {
  id: string;
  title: string;
  category: 'Coding' | 'Writing' | 'Debug' | 'Refactor';
  description: string;
  content: string;
  variables: PromptVariable[];
  tags: string[];
}

export const initialPrompts: PromptTemplate[] = [
  {
    id: 'code-review-pro',
    title: '深度代码审查专家',
    category: 'Coding',
    description: '模拟资深架构师进行代码 Review，关注安全性、性能与可读性。',
    content: `You are a Senior Software Architect. Review the following {{language}} code.

Focus on:
1. Security vulnerabilities (OWASP Top 10)
2. Performance bottlenecks (Big O analysis)
3. Code readability and clean code principles (DRY, SOLID)
4. Edge cases handling

Code to review:
\`\`\`{{language}}
{{code}}
\`\`\`

Provide your feedback in a structured Markdown format with actionable refactoring suggestions.`,
    variables: [
      { key: 'language', label: '编程语言', placeholder: 'e.g. TypeScript' },
      { key: 'code', label: '待审查代码', placeholder: '粘贴代码片段...' }
    ],
    tags: ['Gemini', 'Claude', 'Quality']
  },
  {
    id: 'unit-test-gen',
    title: '全覆盖单元测试生成',
    category: 'Coding',
    description: '生成包含正向、反向及边界情况的全面单元测试用例。',
    content: `Generate comprehensive unit tests for the following function using {{framework}}.

Requirements:
- Cover happy path (expected behavior)
- Cover edge cases (null/undefined inputs, empty arrays, etc.)
- Cover error handling (verify exceptions are thrown)
- Use descriptive test names
- Follow the Arrange-Act-Assert pattern

Function logic:
\`\`\`typescript
{{code}}
\`\`\`

Output only the test file content.`,
    variables: [
      { key: 'framework', label: '测试框架', placeholder: 'Jest / Vitest / PyTest' },
      { key: 'code', label: '目标函数', placeholder: '粘贴函数实现...' }
    ],
    tags: ['TDD', 'Automation']
  },
  {
    id: 'tech-explainer',
    title: '费曼技巧解释器',
    category: 'Writing',
    description: '用通俗易懂的类比解释复杂的技术概念。',
    content: `Explain the technical concept "{{concept}}" to a {{audience}}.

Use the Feynman Technique:
1. Use simple language (no jargon without explanation).
2. Provide a real-world analogy to make it relatable.
3. Highlight the "Why" and "How" briefly.

Context/Details:
{{context}}`,
    variables: [
      { key: 'concept', label: '技术概念', placeholder: 'e.g. Docker, OAuth' },
      { key: 'audience', label: '目标受众', placeholder: 'Junior Dev / PM / 5-year-old' },
      { key: 'context', label: '补充背景', placeholder: '可选的背景信息...' }
    ],
    tags: ['Learning', 'Documentation']
  }
];
