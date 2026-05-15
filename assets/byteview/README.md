# ByteView UGC Strategy Analytics

面向抖音 UGC 策略产品实习岗位的数据分析作品：基于阿里云天池「抖音用户行为数据集」，用 DuckDB SQL + Python 建立内容互动指标体系，用 LLM 内容理解模块把标题/评论转成结构化信号，再沉淀投稿激励策略和 A/B 实验设计。

## 项目亮点

- **数据来源**：阿里云天池「抖音用户行为数据集」。
- **指标体系**：基于 125,539 条用户-视频行为日志，搭建 `raw -> clean -> dim -> mart` 四层 SQL 链路。
- **诊断看板**：输出日趋势、类目互动、小时模式、用户活跃分层、模拟实验分层结果。
- **LLM 应用**：将标题/评论输入 OpenAI-compatible 模型，产出互动潜力、低质风险、内容标签和改写建议；无 API key 时自动使用 heuristic fallback。
- **实验设计**：当前真实数据只支持行为诊断，投稿激励 A/B 结果为模拟表，用于展示实验评估口径，不包装成真实线上因果结论。
- **作品集交付**：提供 GitHub 说明、静态网站模块、报告、SQL 面试题库和可复现脚本。

## JD 能力映射

| JD 关键词 | 项目对应证据 |
| --- | --- |
| 用户调研与数据分析 | 从曝光、点赞、转发、点赞后转发率拆解 UGC 内容消费链路 |
| 策略产品方案 | 输出音乐/日常生活等高互动类目的投稿激励切入假设 |
| 指标口径与效果评估 | `mart_daily_metrics`、`mart_category_metrics`、`mart_experiment_metrics` |
| A/B 实验设计 | 用户级随机分组、主指标/护栏指标、分层评估和边界说明 |
| LLM 能力落地 | prompt、结构化 JSON 输出、离线行为验证、模型边界总结 |
| SQL/Python | DuckDB SQL 建模、Python 自动生成看板/报告/验证结果 |

## 目录结构

```text
.
├── data/sample/                 # 可公开的小样例数据
├── docs/                        # 报告、指标字典、JD 口径、prompt
├── outputs/                     # 全量本地输出，数据库文件被 .gitignore 排除
├── portfolio/                   # 可嵌入个人网站的静态模块
├── scripts/                     # 构建、看板、LLM、验证脚本
├── sql/                         # DuckDB SQL 建模与质量检查
├── README.md
└── requirements.txt
```

## 快速复现

安装依赖：

```powershell
pip install -r requirements.txt
```

本地全量数据复现：

```powershell
python scripts\build_all.py --data-path dy_action.csv --content-path content_samples.csv --llm-limit 100
```

GitHub 样例数据复现：

```powershell
python scripts\build_all.py --data-path data\sample\dy_action_sample.csv --content-path data\sample\content_samples_sample.csv --llm-limit 30 --output-dir outputs_sample --skip-verify
```

可选 LLM API：

```powershell
$env:LLM_API_KEY='你的key'
$env:LLM_API_BASE='https://你的服务商base-url'
$env:LLM_MODEL='你的模型名'
python scripts\build_llm_quality_project.py --data-path dy_action.csv --content-path content_samples.csv --limit 100
```

如果不配置环境变量，脚本会走 `heuristic_fallback_no_api_call`，保证作品链路可复现。

## 主要输出

- `outputs/byteview_dashboard.html`：SQL 指标诊断看板。
- `outputs/dashboard_preview.png`：作品集封面截图。
- `outputs/llm_quality_dashboard.html`：LLM 内容质量评估看板。
- `docs/project_report.md`：项目报告。
- `docs/llm_quality_report.md`：LLM 评估报告。
- `docs/jd_mapping.md`：投递和面试表达口径。
- `portfolio/index.html`：静态网站模块。

## 数据边界

公开仓库默认不提交全量 `dy_action.csv` 和 `content_samples.csv`。`dy_action.csv` 来自阿里云天池「抖音用户行为数据集」，`data/sample/` 只保留脱敏小样例，用于展示脚本接口和复现路径。现有真实字段包括用户、视频、类目、点赞、转发和时间；投稿、实验组、高质投稿为模拟字段，用于实验评估方法展示。
