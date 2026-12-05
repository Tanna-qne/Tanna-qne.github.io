# Tanna-qne · Building energy & automation

开发建筑能耗建模、仿真自动化与 BIM 模型转换工具。公开项目与贡献集中展示在项目主页。

**[中文项目展示 →](https://tanna-qne.github.io/) · [English portfolio →](https://tanna-qne.github.io/?lang=en)**

## 主项目 / Main project

### [DesignBuilder MCP · 建模与仿真自动化](https://github.com/Tanna-qne/designbuilder-mcp)

通过 Python MCP 服务与 C# 桥接，把 DesignBuilder 的参数建模、运行设置和年度模拟连接成自动化流程，保留可编辑的 `.dsb` 模型。扩展 IFC → Honeybee → OpenStudio → EnergyPlus 的模型转换与模拟流程。

- **接口可靠性：** 处理模板参数未生效、导入后脚本丢失，写入后回读核对。
- **模型转换：** 处理分户墙、斜屋面与跨层热区，在两个住宅样例中完成 VRF 全年模拟。
- **直接查看：** [实际热区划分输出](https://github.com/Tanna-qne/designbuilder-mcp/blob/main/docs/images/example-plan-U.svg) · [技术实现](https://github.com/Tanna-qne/designbuilder-mcp/blob/main/docs/designbuilder-integration.md)

Python MCP server and C# bridge for repeatable DesignBuilder modelling and simulation, with editable model output and an IFC-to-energy-model workflow.

## 开源贡献 / Open-source contributions

| 项目 | 技术工作 | 记录 |
|---|---|---|
| honeybee-openstudio | 多房间热区标识映射与空气边界转换，补充回归测试；已合并 | [PR #93](https://github.com/ladybug-tools/honeybee-openstudio/pull/93) |
| bim2sim | 提交 IFC 英制及材料热物性单位解析修复，补充 8 项单元测试 | [PR #886](https://github.com/BIM2SIM/bim2sim/pull/886) |
| PHX | 提交房间合并时生活热水系统保留修复；Windows 编码修复已合并 | [PR #178](https://github.com/PH-Tools/PHX/pull/178) · [PR #179](https://github.com/PH-Tools/PHX/pull/179) |

## 工具链验证 / Toolchain validation

这些算例用于检查工具链和分析流程。

- **[DOE/PNNL 医院原型](https://tanna-qne.github.io/building-energy-sensitivity/hospital-energy-study/)**：复现基准与设计案，年度电、气结果与参考值偏差均小于 2%。
- **[长兴建筑模型](https://github.com/Tanna-qne/building-energy-toolchain/tree/main/projects/changxing)**：14 参数 Morris 分析、150 次全年模拟，以及节能情景比较。[交互结果](https://tanna-qne.github.io/building-energy-toolchain/)
- **[节能经济性分析](https://tanna-qne.github.io/building-energy-sensitivity/)**：节能措施、电价与投资成本敏感度。

模型复现与典型日校准不等于独立现场验证；具体范围、成本假设与限制见各报告。长兴工具链仓库也包含充电情景，展示时与建筑模型测试区分。

<details><summary>其他作品 / Other projects</summary>

[起身十分钟](https://tanna-qne.github.io/qishen-10min/) · [粤语学习](https://tanna-qne.github.io/yue-book/) · [记忆卡](https://tanna-qne.github.io/cards/)

</details>
