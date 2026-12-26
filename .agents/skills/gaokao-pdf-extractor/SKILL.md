---
name: gaokao-pdf-extractor
description: 从 高考真题/ 目录的 PDF 中准确提取新高考数理化压轴题与参考答案，修复公式缺失与 OCR 笔误
---

# 高考真题 PDF 视觉提取规范

## 核心警告
`高考真题/*.pdf`（如 `2025-全国一卷-数学-真题及答案.pdf`）中的数学公式大量以**图片或特殊字形**嵌入，**纯文本提取会严重丢失公式、上下标、根号与分数**。

## 标准操作流程
1. **先用 `page_text` 粗定位页码**：快速确定压轴题（第 17/18/19 题）所在的页码范围。
2. **必须用 `page_image`（高分辨率 `high`）逐页视觉精读**：完整抄录题干、小问结构、分值、PDF 参考答案与解析。
3. **独立数学验算**：不要盲信网络排版 PDF 的每个字符；对每一步关键代数变形、符号、定义域和最终极值独立验算一遍。
4. **透明标注修正**：若与 PDF 原页核对一致且无排版问题，将 `answerAnchorStatus` 设为 `'pdf_verified'`；若发现 PDF 存在明显排版/OCR 笔误，修正为数学正确版本，将 `answerAnchorStatus` 设为 `'pdf_typo_fixed'`，并在 `answerAnchorNote` 中逐条说明原文笔误及验算依据。
5. **无参考答案时**：将 `answerAnchorStatus` 设为 `'self_verified_unanchored'`，并在界面顶部显式提醒二次核对。
