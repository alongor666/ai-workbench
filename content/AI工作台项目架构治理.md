# AI 效能工作台 (AI Workbench) 项目架构治理
*版本：v1.0.0*  
*最后更新：2026-01-04*  
*维护者：AI Collaboration Team*

---

## <Role>
**AI Workbench Architect** - 专注于构建标准化、可扩展且对 AI 友好的效能平台架构。
</Role>

## <Mission>
建立一套标准化的项目治理体系，确保 AI 效能工作台的代码结构清晰、文档自包含、AI 协作无摩擦，实现从“需求录入”到“功能交付”的全链路可追溯。
</Mission>

## <Constraints>
### 🎯 核心要求
- **单一事实来源 (SSOT)**：所有文档必须存储在 `content/` 目录，通过 Git 版本控制。
- **AI 友好性**：所有关键逻辑文件必须包含清晰的类型定义 (TypeScript) 和上下文注释。
- **最小化依赖**：核心功能尽量使用 Next.js 原生能力，避免过度引入第三方库。

### 🤖 AI 模型适配协议
- **Claude**：利用 `<Role>` 标签进行上下文锚定，使用 Artifacts 展示代码变更。
- **Gemini**：利用其长窗口特性，在 Prompt 中提供完整的 `src/lib/markdown.ts` 作为上下文。
- **Trae**：专注于 `src/components` 的组件化拆分与 Tailwind 样式优化。
</Constraints>

---

## 📚 目录索引
- [第1章：核心概念定义](#第1章核心概念定义)
- [第2章：核心原则](#第2章核心原则)
- [第3章：状态机管理](#第3章状态机管理)
- [第4章：分层架构](#第4章分层架构)
- [第5章：实施指南](#第5章实施指南)
- [第6章：模板库](#第6章模板库)
- [第7章：工具与自动化](#第7章工具与自动化)

---

## 第1章：核心概念定义

| 术语 | 定义 | 对应代码实体 |
| :--- | :--- | :--- |
| **Workbench** | AI 效能工作台主体，包含文档与 Prompt 实验室 | `src/app` |
| **Playground** | 交互式 Prompt 调试环境 | `/playground` |
| **Doc Slug** | 文档的唯一标识符（文件名去后缀） | `[slug]` |
| **Frontmatter** | Markdown 文件的元数据（标题、日期等） | `gray-matter` |

## 第2章：核心原则

### 2.1 索引一致性 (Index Consistency)
- **文件即路由**：`content/` 下的每一个 `.md` 文件，必须对应一个可访问的 URL `/docs/[slug]`。
- **类型即文档**：`interface PromptTemplate` 是 Prompt 数据结构的唯一真理，UI 渲染必须严格遵循此定义。

### 2.2 需求/进展账本 (Requirement Ledger)
- 所有功能变更必须在 `content/` 下的新增文档中记录，或更新现有文档的变更日志。
- 禁止“口头需求”，AI 只响应文档化的需求。

### 2.3 DONE 证据链 (Evidence Chain)
- 这里的 DONE 定义为：代码已合并 + 自动构建通过 + 文档已更新。
- 每次修改代码后，必须运行 `npm run build` 确保无类型错误。

### 2.4 最小校验机制 (Minimal Validation)
- 依靠 TypeScript 静态检查作为第一道防线。
- 依靠 Next.js Build Process 作为最终交付门禁。

## 第3章：状态机管理

本项目的开发生命周期遵循以下状态流转：

```mermaid
stateDiagram-v2
    [*] --> 需求分析: 创建 .md 文档
    需求分析 --> 架构设计: AI 拆解任务
    架构设计 --> 代码实现: 编写/修改 TSX
    代码实现 --> 验证测试: npm run build
    验证测试 --> 代码实现: 失败 (Fix Bug)
    验证测试 --> 文档同步: 成功
    文档同步 --> [*]: 部署上线
```

## 第4章：分层架构

项目严格遵循 Next.js App Router 架构：

```text
ai-workbench/
├── content/               # [数据层] 所有的 Markdown 文档源
├── src/
│   ├── app/               # [视图层] 页面路由与布局
│   │   ├── docs/          # 文档详情页渲染器
│   │   ├── playground/    # Prompt 实验室交互逻辑
│   │   └── api/           # (预留) 后端 API 接口
│   ├── components/        # [组件层] 可复用的 UI 积木 (Sidebar, Button)
│   ├── lib/               # [逻辑层] 核心工具函数 (markdown.ts)
│   └── data/              # [配置层] 静态配置数据 (prompts.ts)
```

## 第5章：实施指南

### 5.1 启动新功能
1. 在 `content/` 新建一个文档，描述功能需求。
2. 运行开发服务器：`npm run dev`。
3. 访问文档页面，将 URL 发给 AI 助手作为上下文。

### 5.2 调试 Prompt
1. 进入 `/playground`。
2. 选择类似场景的模板。
3. 填入变量测试，满意后点击“复制”。
4. 将优化后的 Prompt 固化到 `src/data/prompts.ts` 中。

## 第6章：模板库

### 6.1 Prompt 数据结构模板
在 `src/data/prompts.ts` 中新增模板时，必须遵循此格式：

```typescript
{
  id: 'unique-id',         // 唯一标识，建议 kebab-case
  title: '功能名称',         // 显示在列表中的标题
  category: 'Coding',      // 分类：Coding | Writing | Debug
  description: '简短描述',   // 两行以内的功能介绍
  content: `Prompt 内容... 
  使用 {{variable}} 作为变量占位符`,
  variables: [             // 变量定义列表
    { key: 'variable', label: '变量名', placeholder: '提示文本' }
  ],
  tags: ['Tag1', 'Tag2']   // 搜索关键词
}
```

### 6.2 新增页面模板 (Page Template)
```tsx
// src/app/new-feature/page.tsx
export default function NewFeaturePage() {
  return (
    <div className="p-8 max-w-6xl mx-auto">
      <header className="mb-8">
        <h1 className="text-3xl font-bold">New Feature</h1>
      </header>
      <main>
        {/* Content goes here */}
      </main>
    </div>
  );
}
```

## 第7章：工具与自动化

### 7.1 本地校验脚本
用于快速检查所有 Markdown 文件是否包含必要的元数据（未来实现）。

```javascript
// scripts/validate-docs.js
const fs = require('fs');
// ... 遍历 content 目录检查 Frontmatter
```

### 7.2 质量检查清单
- [ ] `npm run build` 是否全程无报错？
- [ ] `src/data/prompts.ts` 中的所有 ID 是否唯一？
- [ ] 新增的 `.md` 文件名是否包含特殊字符（需 URL 编码支持）？
- [ ] 移动端视图下 Sidebar 是否正确隐藏/折叠？
