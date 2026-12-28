# 开卷数学 · 深圳高考数学

[历年真题](https://bergman97979.github.io/shenzhen-gaokao-math-map/?model=real#map)　[课改后备考](https://bergman97979.github.io/shenzhen-gaokao-math-map/?model=prep#map)　[真题思维导图](https://bergman97979.github.io/shenzhen-gaokao-math-map/?model=real#mind)　[按卷面题型展开](https://bergman97979.github.io/shenzhen-gaokao-math-map/?model=real#mind/exam)

两个入口各有题型地图、试卷索引和大题拆解。“另开对照”可在另一个浏览器窗口或标签页打开另一套资料。无需登录，不保存学习记录。临时收藏只在当前页面保留。

## 历年真题

只收深圳普通高考适用的数学真题，含全部选做题。27 年共 41 份，883 个原题号，1,114 条题号及小问记录。对应 205 个知识点、356 种考法、747 套同型例题解法。可直接查 [255 道解答题](https://bergman97979.github.io/shenzhen-gaokao-math-map/?model=real#big) 或在 [试卷索引](https://bergman97979.github.io/shenzhen-gaokao-math-map/?model=real#papers) 输入“2016 文科 17”。

| 年份 | 卷别 | 份数 |
|---|---|---:|
| 2000–2006 | 广东适用同卷，早年有多省共用卷 | 7 |
| 2007–2015 | 广东卷，分文理 | 18 |
| 2016–2020 | 全国Ⅰ卷，分文理 | 10 |
| 2021–2026 | 广东适用的新高考或新课标Ⅰ卷，不分文理 | 6 |

每种考法在同一年最多记一次。可切换理科加统一卷、文科加统一卷、各时期的真题。点亮的年份可查看卷别、题号及考法摘要。按题类筛选时，分母只含设置该题类的年份，例如多选题有 6 年。两种思维导图均取自完整 27 年真题，仅展示有相应真题出处的考法。

用卷依据见 [2007 年广东高考方案](https://edu.sina.com.cn/exam/2006-08-04/175148985.html)、[广东 2016 年起使用全国卷的通知](https://gzzk.gz.gov.cn/gkck/gkckxx/wjtz/content/post_5085867.html)、[广东省教育考试院高考改革说明](https://eea.gd.gov.cn/attachment/0/330/330714/2282155.pdf#page=9) 和 [2026 年普通高校招生规定](https://szeb.sz.gov.cn/attachment/1/1713/1713627/12781791.pdf#page=3)。

2000–2020 年参考 [deekur / gaokaomath](https://github.com/deekur/gaokaomath) 公开重排本（[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)），后期部分卷另以该库为备用来源。索引保留试卷链接，考法摘要、标签、提示及同型练习另行编写。已发现的重排差异在试卷说明中注明。题型关联也包括解一道题时用到的局部方法。来源站点可能只开放预览，访问外部原卷要联网。

## 课改后备考

按 [广东省普通高中课程实施方案](https://www.szgm.gov.cn/gmwtjy/gkmlpt/content/8/8982/mpost_8982697.html)，以 2020 年秋季入学、2023 年参加高考的学生为第一届。共 20 份资料，517 条题号及小问记录。收录 438 种题型、911 套解法，含基础拓展。另有 [18 道原创综合题](https://bergman97979.github.io/shenzhen-gaokao-math-map/?model=prep#big/practice/1) 与 [14 道选择填空自测](https://bergman97979.github.io/shenzhen-gaokao-math-map/?model=prep#big/quick/1)。

- 默认考频按 2023–2026 年 4 套适用真题和 5 套深圳调研整卷计算，每卷同一考法只计一次。可单看真题或深圳调研。
- 2023 年深圳二模只收解答题，2026 年深圳二模部分依据命题说明和评分标准。两份节选和 9 份校卷可以查阅，不计入考频。2023 年深圳一模尚未核齐。
- 解答题拆解含 57 题，涵盖真题和市级调研已收录的解答题。校卷单独查试卷索引。

高频表示在当前统计范围中占比至少 50%，中频至少 25% 且不足 50%，低频大于零且不足 25%。只在选样外出现的列入其他卷。风险标签按检查项的数量编排。频率描述样本，风险标签供检查步骤用。内容未由教师逐题独立审校。

## 构建

- `data/knowledge.txt`、`data/hist-keys.txt` 和 `data/cards-*.txt` 保存知识点、题型、例题、解法及易错点。
- `data/archive.json` 保存 2000–2020 年的卷别、来源、题号、考法和大题思路。`data/papers.json` 与 `data/index.txt` 保存近年真题和深圳卷。`data/practice.json`、`data/quick.json` 为原创练习。
- 运行 `python3 tools/build.py` 校验题号、年份、解法及引用，生成 `data.js`。运行 `python3 tools/offline.py 深圳高考数学题型地图.html` 生成可本地打开的单文件。
