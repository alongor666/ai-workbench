# CLAUDE.md - Claude协作协议

## 🚪 必经入口
- 首先读取三大索引：`content/开发文档/00_index/DOC_INDEX.md`、`content/开发文档/00_index/CODE_INDEX.md`、`content/开发文档/00_index/PROGRESS_INDEX.md`
- 其次检查两本账：`BACKLOG.md`、`PROGRESS.md`

## 🛡️ 护栏机制
- 🚫 **禁止修改**：任何 `src/` 下的业务实现文件（除非有明确的 Issue 授权）
- 🚫 **禁止修改**：`content/` 下的数据字典与指标定义
- 🚫 **禁止修改**：目录结构
- ✅ **允许操作**：仅在 `content/` 文档、根目录治理文件中操作

## 📋 交付协议  
- 新增需求必须先进 `BACKLOG.md`
- DONE 必须满足三个条件：文档路径 + 代码路径 + 验收证据
- 涉及核心层改动必须更新对应 `INDEX.md`

## 🔧 工具使用
- 优先使用 TodoWrite 工具跟踪任务状态
- 使用 SearchCodebase 工具避免重复工作
- 遵循状态机转换规则：PROPOSED -> TRIAGED -> IN_PROGRESS -> BLOCKED -> DONE
