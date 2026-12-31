// Chinese version. Each English text on the page maps to its translation.
// If the English in index.html changes, update the matching line here, or that text stays in English.
window.ZH = {
  "Motivation":
    "动机",
  "Method":
    "方法",
  "Generalization":
    "泛化",
  "RoboFM generalizes across environments and tasks, and is compatible with both harnesses":
    "RoboFM 能跨环境、跨任务泛化，并适配两种 Harness",
  "Real world":
    "真机",
  "Results":
    "结果",
  "Findings":
    "发现",
  "What’s next":
    "下一步",
  "Citation":
    "引用",
  "Contents":
    "目录",
  "An open-weight agentic model that learns <span class=\"keep\">robot-use</span> capabilities from action demonstrations":
    "开放权重的 Agent 模型，从动作演示中学会操作机器人",
  "of demonstrations used, from about 30,000 hours available":
    "用到的演示时长，现有演示约 3 万小时",
  "active parameters per token, on the Pareto frontier of open-weight robot-use agents (RUAs)":
    "处理每个 token 时的激活参数，位于开放权重机器人 Agent（RUA）的帕累托前沿",
  "on RoboDojo, outperforming GPT-6 Astra (22.5%)":
    "RoboDojo 成功率，超过 GPT-6 Astra（22.5%）",
  "#1":
    "第一",
  "Open-weight RUA in OOD":
    "OOD 测试中的开放权重 RUA",
  "outperforming PEAR and OpenETA":
    "超过 PEAR 和 OpenETA",
  "We introduce <strong>RoboFM</strong>, an open-weight robot foundation model that controls a robot by looking, reasoning and calling tools. It learns this from action demonstrations that already exist. <strong>RoboFM-A2T</strong> (Action-to-Trajectory) finds the key decisions in a demonstration, reconstructs the tool calls behind them, and writes the reasoning for each one.":
    "我们推出 <strong>RoboFM</strong>，一个开放权重的机器人基础模型，通过观察、推理和调用工具来操作机器人。这些能力来自现有的动作演示：<strong>RoboFM-A2T</strong>（Action-to-Trajectory）找出演示中的关键决策，重建背后的工具调用，再为每一次调用写出推理。",
  "With 3.84 hours of demonstrations, plus agent rollouts and auxiliary data, RoboFM improves on its base model, Qwen4-35A3, on all four simulated benchmarks. Averaged over five settings it succeeds <strong>39.2%</strong> of the time, up from 25.5%, and ahead of the strongest 27B agent at 36.2%.":
    "只用 3.84 小时演示，加上 Agent 交互记录和辅助数据，RoboFM 在全部四个仿真评测上都超过了基座模型 Qwen4-35A3。五项测试的平均成功率达到 <strong>39.2%</strong>，基座模型为 25.5%，最强的 27B Agent 为 36.2%。",
  "It also reasons through unseen tasks. RoboFM transfers zero-shot to RoboCasa kitchens it never saw. On a real robot, the same checkpoint completes five tasks, noticing its own failures and trying again.":
    "面对没见过的任务，它同样能推理。RoboFM 零样本迁移到从未见过的 RoboCasa 厨房；在真机上，同一个检查点完成了五项任务，途中能发现自己的失误并重新尝试。",
  "RoboFM-A2T turned 3.84 hours of demonstrations into 843 trajectories. We mixed in 2,276 agent rollouts, tool-use examples and auxiliary question answering, then fine-tuned Qwen4-35A3 on the mix to get RoboFM.":
    "RoboFM-A2T 用 3.84 小时演示合成 843 条轨迹，混入 2,276 条 Agent 交互记录、工具示例和辅助问答，监督微调 Qwen4-35A3，得到 RoboFM。",
  "From 3.84 hours to 30,000: scaling embodied agents has only just begun":
    "从 3.84 小时到 3 万小时，具⁠身 Agent 的 Scaling 才刚刚开始",
  "We estimate that roughly 30,000 hours of robot demonstrations already exist. RoboFM has learned from 3.84 of them.":
    "据我们估算，现有的机器人演示约有 3 万小时，RoboFM 只用了其中的 3.84 小时。",
  "41.8% at 3.84 h":
    "3.84 小时，41.8%",
  "RoboCasa success rate against demonstration hours. Measured: 32.7% for the base model and 41.8% for RoboFM at 3.84 hours. An illustrative dashed curve continues to the roughly 30,000 hours available":
    "RoboCasa 成功率与演示时长的关系。实测：基座模型 32.7%，3.84 小时的 RoboFM 为 41.8%。示意虚线延伸至约 3 万小时。",
  "RoboFM improves on its base model, Qwen4-35A3, in every environment. On RoboDojo it nearly triples the base model’s success, from 8.3% to 23.8%, and passes the 22.5% published for GPT-6 Astra.":
    "在每个环境中，RoboFM 都超过了基座模型 Qwen4-35A3。在 RoboDojo 上，成功率从 8.3% 提高到 23.8%，接近原来的三倍，也超过了 GPT-6 Astra 公布的 22.5%。",
  "Outperforms GPT-6 Astra on RoboDojo, and its base model in every environment":
    "RoboDojo 上超过 GPT-6 Astra，每个环境都超过基座模型",
  "Outperforms 27B agents with a ninth of the active parameters":
    "激活参数只有九分之一，超过 27B 的 Agent",
  "Averaged over all five settings, RoboFM reaches 39.2%. Fast-RUA, the strongest 27B robot-use agent (RUA), reaches 36.2% with nine times as many active parameters.":
    "五项测试平均下来，RoboFM 的成功率为 39.2%。最强的 27B 机器人 Agent（RUA）Fast-RUA 为 36.2%，激活参数却是它的九倍。",
  "Mean success against active parameters. RoboFM reaches 39.2% with 3B active parameters, up from 25.5% for its base model. Fast-RUA reaches 36.2%, PEAR 18.3% and OpenETA 17.8% with 27B.":
    "平均成功率与激活参数的关系。RoboFM 激活 3B 参数，平均成功率 39.2%，基座模型为 25.5%。27B 的 Fast-RUA 为 36.2%，PEAR 为 18.3%，OpenETA 为 17.8%。",
  "On RoboDojo, RoboTwin and both RoboCasa settings, it leads all three 27B robot-use agents.":
    "在 RoboDojo、RoboTwin 和两项 RoboCasa 测试上，它领先全部三个 27B 机器人 Agent。",
  "Task success rate (%), each chart on its own scale. RoboFM activates 3B parameters per token; the other agents activate 27B.":
    "任务成功率（%），每张图刻度不同。RoboFM 处理每个 token 时激活 3B 参数，其他 Agent 为 27B。",
  "Generalizes to OOD scenarios, while PEAR and OpenETA do not":
    "能泛化到分布外（OOD）场景，PEAR 和 OpenETA 则不能",
  "To compare agents fairly, we divide each score by GPT-6 Astra’s on the same benchmark. On out-of-distribution (OOD) benchmarks, which it never trained on, RoboFM keeps <strong>78%</strong> of its LIBERO level. PEAR keeps 5% and OpenETA 6%.":
    "为了公平比较，我们把每个得分除以 GPT-6 Astra 在同一评测上的得分。在从未训练过的分布外（OOD）评测上，RoboFM 保留了 LIBERO 水平的 <strong>78%</strong>，PEAR 只剩 5%，OpenETA 只剩 6%。",
  "We gave the same checkpoint five requests on a Franka Research 3 arm, a setup that does not appear in its post-training data. There was no fine-tuning for the tasks or the arm. Pick a task, then click any thought to jump to that moment.":
    "我们把同一个检查点装到后训练中没用过的 Franka Research 3 机械臂上，直接下达五条指令，没有针对这些任务或这台机械臂做任何微调。选一项任务，再点击任意一步推理，就能跳到对应的画面。",
  "What training taught us":
    "训练中的四个发现",
  "Model-compatible reasoning works better":
    "契合模型的推理方式更有效",
  "One-sentence reason":
    "一句话理由",
  "Agent-style reasoning":
    "Agent 式推理",
  "Reasoning tokens per turn, in training":
    "训练时每轮推理 token 数",
  "Reasoning tokens per turn, at inference":
    "推理时每轮推理 token 数",
  "RoboTwin success":
    "RoboTwin 成功率",
  "RoboCasa success":
    "RoboCasa 成功率",
  "It learns to check its own work":
    "它学会了检查自己的结果",
  "As training goes on, RoboFM looks more and moves less. After an action, it is far more likely to look at the result before doing anything else.":
    "随着训练推进，RoboFM 看得更多，动得更少。每做完一个动作，它更常先看看结果，再决定下一步。",
  "Before training":
    "训练前",
  "After training":
    "训练后",
  "The first row is the chance that the turn after an action asks for an observation or a crop. The other rows are shares of all tool calls. All in %, on 40 LIBERO tasks.":
    "第一行为执行动作后，下一轮请求观察或裁剪的概率；其余两行为占全部工具调用的比例。单位均为 %，基于 40 项 LIBERO 任务。",
  "Reasoning efficiency improves with training":
    "推理效率随训练提升",
  "From step 200 to step 541, reasoning per turn shrinks by 30% and total output by 36%, yet the model solves four more of the same 40 LIBERO tasks. Before that, success first drops below the base model, then recovers as reasoning grows to about 3,000 tokens per turn.":
    "从第 200 步到第 541 步，每轮推理缩短 30%，总输出减少 36%，却在同一组 40 项 LIBERO 任务中多完成了 4 项。在此之前，成功率先降到基座模型以下，随后推理增长到每轮约 3,000 个 token，成功率也随之回升。",
  "Harnesses: one checkpoint works through two interfaces":
    "Harness：同一个检查点，两种接口都能用",
  "An agent reaches the robot through an interface, called a harness. RoboX takes structured tool calls, and CaPtain runs Python code. PEAR and OpenETA do well on one and almost fail on the other. RoboFM, trained on both, comes second on each.":
    "Agent 通过接口（Harness）操作机器人：RoboX 接收结构化的工具调用，CaPtain 运行 Python 代码。PEAR 和 OpenETA 在其中一种上表现很好，换到另一种几乎全部失败。RoboFM 两种都训练过，在两边都排第二。",
  "Works with":
    "能用的接口",
  "Both":
    "两种都能用",
  "CaPtain only":
    "仅 CaPtain",
  "RoboX only":
    "仅 RoboX",
  "Neither":
    "都不能用",
  "LIBERO success rate (%), 40 tasks per harness. Blue: above 50%. Orange: below 20%. PEAR’s RoboX score is provisional and counts pending trials as failures.":
    "LIBERO 成功率（%），每种 Harness 测试 40 项任务。蓝色为 50% 以上，橙色为 20% 以下。PEAR 在 RoboX 上的得分为暂定结果，未完成的测试按失败计算。",
  "Looks right after acting":
    "执行后马上查看结果",
  "Camera crops":
    "裁剪放大",
  "Direct actions":
    "直接执行动作",
  "keeps":
    "保留",
  "Task success rate (%), all bars on the same scale; increases are in percentage points. RoboFM and its base model use the same number of episodes on each benchmark: 84, 200, 250, 208 and 52. GPT-6 Astra’s score is its published one.":
    "任务成功率（%），所有条形使用同一刻度，增幅单位为百分点。RoboFM 和基座模型在每项评测上的测试次数相同，依次为 84、200、250、208 和 52 次。GPT-6 Astra 为公布结果。",
  "New environments: RoboCasa kitchens it has never seen":
    "新环境：走进没见过的 RoboCasa 厨房",
  "RoboCasa contributes no trajectories to training, so it is the <strong>out-of-distribution (OOD)</strong> test.":
    "后训练没有用过任何 RoboCasa 的操作轨迹，因此它是<strong>分布外（OOD）</strong>测试。",
  "In the non-mobile tasks, the arm works from a fixed position. RoboFM completes <strong>87 of 208</strong> episodes (41.8%), up from 68 (32.7%) for its base model, a gain of <strong>9.1 points</strong>.":
    "非移动操作中，底座不动，只用机械臂。RoboFM 在 208 次测试中成功了 <strong>87 次</strong>（41.8%），基座模型为 68 次（32.7%），提高了 <strong>9.1 个百分点</strong>。",
  "New tasks: mobile manipulation, which training never showed":
    "新任务：移动操作，训练中从没有示例",
  "When a target is out of reach, the robot has to drive its base before it reaches out. Our training trajectories never show base control, yet RoboFM completes <strong>14 of 52</strong> episodes (26.9%), up from 9 (17.3%), a gain of <strong>9.6 points</strong>.":
    "目标够不着，得先挪动底座再伸手。尽管训练轨迹里没有底座控制示例，RoboFM 在 52 次测试中仍成功了 <strong>14 次</strong>（26.9%），基座模型为 9 次（17.3%），提高了 <strong>9.6 个百分点</strong>。",
  "Base model (Qwen4-35A3)":
    "基座模型（Qwen4-35A3）",
  "vs. base model":
    "较基座模型",
  "vs. GPT-6 Astra":
    "较 GPT-6 Astra",
  "So we asked: <strong>How can we enable foundation models to learn robot-use capabilities from existing action demonstrations at scale?</strong>":
    "于是我们想问：<strong>如何让基础模型从现有的动作演示中，规模化地学会操作机器人？</strong>",
  "Bringing 30,000 hours of demonstrations back to life":
    "让 3 万小时演示数据“起死回生”",
  "From actions to agentic trajectories with reasoning":
    "RoboFM-A2T 怎么把动作“反向编译”成思考轨迹？",
  "<strong>Why can’t demonstrations be used as they are?</strong> A demonstration of swapping two blocks contains camera images and the coordinates the arm reached. What it lacks is how anyone got from the picture to those coordinates. Training a vision-language model on the raw motion gives it an answer with no working.":
    "<strong>为什么演示数据不能直接用？</strong>以交换红蓝两块 T 形积木的位置为例，演示记录了相机画面和机械臂到达的坐标，却没说操作者是怎么根据画面确定这些坐标的。直接用原始动作训练视觉语言模型，就像只给答案，不给解题过程。",
  "<strong>How do we do it?</strong> RoboFM-A2T turns robot action demonstrations into multi-turn agentic trajectories through a five-stage pipeline.":
    "<strong>我们怎么做的？</strong>RoboFM-A2T 通过五阶段流水线，把机器人动作演示转化为多轮 Agent 轨迹。",
  "<i>02</i><span>With 3B active parameters, RoboFM is on the <mark>Pareto frontier of open-weight RUAs</mark></span>":
    "<i>02</i><span>仅激活 3B 参数，RoboFM 站上<mark>开放权重 RUA 的帕累托前沿</mark></span>",
  "Real world: five tasks it never practiced, on a real robot":
    "真机：接到五项没练过的任务",
  "Failure recovery and multi-source action demonstrations help":
    "失败纠错和多来源的动作演示都有帮助",
  "Task success rate (%) on non-mobile tasks, 208 episodes per model. In the video, RoboFM moves food from the counter to the blender.":
    "非移动操作的任务成功率（%），每个模型测 208 次。视频中，RoboFM 从台面抓起食材，放进搅拌机。",
  "Task success rate (%) on mobile tasks, 52 episodes per model. In the video, RoboFM drives to the fridge and pushes the door shut.":
    "移动操作的任务成功率（%），每个模型测 52 次。视频中，RoboFM 开到冰箱旁，把门推合。",
  "<strong>It fills in what the request leaves out.</strong> Asked for a book related to a film starring Anne Hathaway, the model <button class=\"jump\" data-j=\"books,5.5\">recalls <em>The Devil Wears Prada</em></button> and picks the book marked “PRADA”. Asked to weigh the most sour fruit, it <button class=\"jump\" data-j=\"weigh,4\">settles on the lemon</button>. The drawer instruction can be read two ways, with the screwdriver ending up on the cabinet or inside the drawer. The model asks <button class=\"jump\" data-j=\"drawer,6.5\">why it would be told to close the drawer</button> if the tool stayed on top.":
    "<strong>指令没说的，它自己补上。</strong>要找一本和安妮·海瑟薇主演的电影有关的书，模型<button class=\"jump\" data-j=\"books,5.5\">想到了《穿普拉达的女王》</button>，选中了印着“PRADA”的那本。要称最酸的水果，它<button class=\"jump\" data-j=\"weigh,4\">选了柠檬</button>。抽屉任务的指令有两种理解：螺丝刀可以留在柜子上，也可以放进抽屉里。模型反问自己：如果工具一直留在上面，<button class=\"jump\" data-j=\"drawer,6.5\">最后为什么要关抽屉</button>？",
  "<strong>It notices when something did not work.</strong> The first grasp on the book comes up empty. RoboFM <button class=\"jump\" data-j=\"books,51\">sees that the book stayed put</button>, reasons that the pads slipped off the top edge, and <button class=\"jump\" data-j=\"books,55.5\">goes in lower</button>. On the whiteboard, it <button class=\"jump\" data-j=\"whiteboard,110\">finds the G intact after two passes</button> and changes the height of the eraser.":
    "<strong>没做成，它看得出来。</strong>第一次抓书，抓了个空。RoboFM <button class=\"jump\" data-j=\"books,51\">发现书还在原地</button>，推断是指垫从书的上边缘滑脱了，于是<button class=\"jump\" data-j=\"books,55.5\">降低高度再抓</button>。擦白板时，它<button class=\"jump\" data-j=\"whiteboard,110\">擦了两遍，发现 G 依然完整</button>，便调整了板擦的高度。",
  "<strong>It checks before calling a job finished.</strong> While drying the plate, the model lifts the tissue after each stroke and <button class=\"jump\" data-j=\"plate,96.5\">looks for water that remains</button>. Later it has to decide whether a dark patch is <button class=\"jump\" data-j=\"plate,169.5\">water or the plate’s own texture</button>, and views it from another angle.":
    "<strong>确认做好了，才算完成。</strong>擦盘子时，模型每擦一下就抬起纸巾，<button class=\"jump\" data-j=\"plate,96.5\">看看还有没有水</button>。后来它还要判断一块深色痕迹<button class=\"jump\" data-j=\"plate,169.5\">是水，还是盘子本身的纹理</button>，于是换了个角度再看。",
  "Today’s two ways to train it are both expensive":
    "现有的两条训练路线，成本都很高",
  "Reinforcement learning is costly":
    "强化学习成本高",
  "About 50,000 GPU-hours":
    "约 5 万 GPU 小时",
  "for one early run of the 27B PEAR model":
    "27B 的 PEAR 早期一次训练的用量",
  "Agent rollouts are expensive":
    "采集 Agent 交互记录很贵",
  "Live interaction, every time":
    "每一次都要实际交互",
  "An agent has to work through a task in an environment to produce each trajectory":
    "每条轨迹都需要 Agent 在环境中实际执行一遍任务",
  "30,000 hours of demonstrations are available":
    "现有 3 万小时演示数据可用",
  "Already recorded":
    "已经录制完成",
  "They hold only images and motion; the thinking in between was never recorded":
    "它们只有画面和动作，中间的思考从未被记录",
  "Watch film":
    "观看影片",
  "Ask a robot to turn “AGI” into “AI” on a whiteboard. It has to see that only the G must go, find something to erase it with, and notice when a wipe has left the letter intact. The task takes a loop of looking, reasoning, acting and checking.":
    "让机器人把白板上的“AGI”变成“AI”，它要看出只需擦掉 G，找到能擦的工具，还要发现哪一次没有擦掉。完成这个任务，靠的是观察、推理、执行、检查的闭环。",
  "Asked for a book related to a film starring Anne Hathaway, the model <button class=\"jump\" data-j=\"books,5.5\">recalls <em>The Devil Wears Prada</em></button> and picks the book marked “PRADA”. Asked to weigh the most sour fruit, it <button class=\"jump\" data-j=\"weigh,4\">settles on the lemon</button>. The drawer instruction can be read two ways, with the screwdriver ending up on the cabinet or inside the drawer. The model asks <button class=\"jump\" data-j=\"drawer,6.5\">why it would be told to close the drawer</button> if the tool stayed on top.":
    "要找一本和安妮·海瑟薇主演的电影有关的书，模型<button class=\"jump\" data-j=\"books,5.5\">想到了《穿普拉达的女王》</button>，选中了印着“PRADA”的那本。要称最酸的水果，它<button class=\"jump\" data-j=\"weigh,4\">选了柠檬</button>。抽屉任务的指令有两种理解：螺丝刀可以留在柜子上，也可以放进抽屉里。模型反问自己：如果工具一直留在上面，<button class=\"jump\" data-j=\"drawer,6.5\">最后为什么要关抽屉</button>？",
  "The first grasp on the book comes up empty. RoboFM <button class=\"jump\" data-j=\"books,51\">sees that the book stayed put</button>, reasons that the pads slipped off the top edge, and <button class=\"jump\" data-j=\"books,55.5\">goes in lower</button>. On the whiteboard, it <button class=\"jump\" data-j=\"whiteboard,110\">finds the G intact after two passes</button> and changes the height of the eraser.":
    "第一次抓书，抓了个空。RoboFM <button class=\"jump\" data-j=\"books,51\">发现书还在原地</button>，推断是指垫从书的上边缘滑脱了，于是<button class=\"jump\" data-j=\"books,55.5\">降低高度再抓</button>。擦白板时，它<button class=\"jump\" data-j=\"whiteboard,110\">擦了两遍，发现 G 依然完整</button>，便调整了板擦的高度。",
  "While drying the plate, the model lifts the tissue after each stroke and <button class=\"jump\" data-j=\"plate,96.5\">looks for water that remains</button>. Later it has to decide whether a dark patch is <button class=\"jump\" data-j=\"plate,169.5\">water or the plate’s own texture</button>, and views it from another angle.":
    "擦盘子时，模型每擦一下就抬起纸巾，<button class=\"jump\" data-j=\"plate,96.5\">看看还有没有水</button>。后来它还要判断一块深色痕迹<button class=\"jump\" data-j=\"plate,169.5\">是水，还是盘子本身的纹理</button>，于是换了个角度再看。",
  "“I want ‘AI’ on the whiteboard.”":
    "“我想在白板上看到 AI。”",
  "Pause":
    "暂停",
  "<span class=\"keep\"><sup>1</sup>Shanghai Jiao Tong University</span> <span class=\"keep\"><sup>2</sup>Fudan University</span> <span class=\"keep\"><sup>3</sup>University of Michigan, Ann Arbor</span>":
    "<span class=\"keep\"><sup>1</sup>上海交通大学</span> <span class=\"keep\"><sup>2</sup>复旦大学</span> <span class=\"keep\"><sup>3</sup>密歇根大学安娜堡分校</span>",
  "<span class=\"keep\"><sup>*</sup>Equal contribution</span> <span class=\"keep\"><sup>†</sup>Project lead</span>":
    "<span class=\"keep\"><sup>*</sup>共同一作</span> <span class=\"keep\"><sup>†</sup>项目负责人</span>",
  "Watch it reason, step by step":
    "逐步查看它的推理过程",
  "Paper":
    "论文",
  "soon":
    "即将公开",
  "Code":
    "代码",
  "Weights":
    "模型权重",
  "Data":
    "数据",
  "Goal":
    "目标",
  "Question":
    "问题",
  "Potential":
    "潜力",
  "Turn AGI into AI":
    "把 AGI 变成 AI",
  "Find the right book":
    "找到那本书",
  "Weigh the sourest fruit":
    "称最酸的水果",
  "Dry the plate":
    "擦干盘子",
  "Put the screwdriver away":
    "收好螺丝刀",
  "Observe":
    "观察",
  "Crop":
    "裁剪放大",
  "Geometry":
    "几何测量",
  "Act":
    "执行",
  "Play":
    "播放",
  "Full screen":
    "全屏",
  "Steps are the reasoning captions shown in each video, with the first tool called at that step. Each video shows a single trial.":
    "右侧各步译自视频中的英文推理字幕，并标出该步调用的第一个工具。每段视频都是一次完整的单次尝试。",
  "It fills in what the request leaves out":
    "指令没说的，它自己补上",
  "It notices when something did not work":
    "没做成，它看得出来",
  "It checks before calling a job finished":
    "确认做好了，才算完成",
  "A demonstration of swapping two blocks contains camera images and the coordinates the arm reached. What it lacks is how anyone got from the picture to those coordinates. Training a vision-language model on the raw motion gives it an answer with no working.":
    "以交换红蓝两块 T 形积木的位置为例，演示记录了相机画面和机械臂到达的坐标，却没说操作者是怎么根据画面确定这些坐标的。直接用原始动作训练视觉语言模型，就像只给答案，不给解题过程。",
  "RoboFM-A2T starts from where the arm ended up and works backwards. It finds the key decisions, reconstructs the tool calls an agent would have needed, and writes the reasoning that connects each observation to the next call.":
    "RoboFM-A2T 从机械臂最终到达的位置往回推：找出关键决策节点，补全 Agent 需要的工具调用，再写出从每次观测到下一次调用之间的推理。",
  "“Pick up the two T-shaped blocks, swap their positions, and place them back with the correct orientations.”":
    "“拿起两块 T 形积木，交换它们的位置，并按正确的朝向放回去。”",
  "Key frame extraction":
    "关键帧提取",
  "Semantic grounding":
    "语义定位",
  "Subtask":
    "子任务",
  "Motion":
    "动作",
  "Uncertainty":
    "不确定性",
  "Tool chain reconstruction":
    "工具调用链重建",
  "Reasoning synthesis":
    "推理合成",
  "Data curation and mixing":
    "数据筛选与混合",
  "Knowing how the recording ends makes it tempting to write reasoning that cheats. So for each step the pipeline only sees what was available at that moment: current views, up to four earlier turns, and a summary of progress. The result of the pending call and all later images are withheld. If the gripper closes out of sight, the grasp stays unconfirmed until a later observation settles it.":
    "已经知道结局，写推理时就容易“偷看答案”。所以在每一步，A2T 只能看到当时已有的信息：当前画面、最多前四轮交互和进度摘要。即将执行的调用结果和之后的画面都不可见。如果夹爪在画面外闭合，就先记为“未确认抓住”，直到后续观测给出证据。",
  "RoboCasa":
    "RoboCasa 非移动",
  "RoboCasa mobile":
    "RoboCasa 移动",
  "Base model":
    "基座模型",
  "Reasoning tokens per turn (mean)":
    "每轮推理的平均 token 数",
  "LIBERO success rate (%)":
    "LIBERO 成功率（%）",
  "Five checkpoints on the same 40 LIBERO tasks with RoboX. The horizontal axis is the training step; 0 is the base model.":
    "五个检查点，使用 RoboX 测试同一组 40 项 LIBERO 任务。横轴为训练步数，0 代表基座模型。",
  "RoboCasa success rate":
    "RoboCasa 成功率",
  "base model":
    "基座模型",
  "RoboFM today":
    "现在的 RoboFM",
  "About 30,000 h":
    "约 3 万小时",
  "already recorded":
    "已有演示",
  "Hours of demonstrations, log scale after 0":
    "演示时长（小时），0 之后为对数刻度",
  "RoboCasa non-mobile tasks (OOD, 208 episodes) as an example. The two filled points are measured; RoboFM’s gain comes from the full training mixture, including agent rollouts. There are roughly 7,800 times more demonstrations to learn from. The dashed curve illustrates the direction we expect; it is not a measured result or a forecast.":
    "以 RoboCasa 非移动操作（OOD，208 次测试）为例。两个实心点为实测结果；RoboFM 的提升来自包括 Agent 交互记录在内的全部训练数据。可供学习的演示大约还有 7,800 倍。虚线仅示意我们预期的方向，不是实测结果，也不是预测。",
  "Different people solve the same task differently. After a slip, one demonstrator moves the grasp point and another steadies the object with a second hand. Our next step is to scale A2T across many more demonstrators so the model can learn from that variety.":
    "同一个任务，不同的人会有不同的做法。抓取失手后，有人会换个抓取点，也有人会伸出另一只手托住物体。接下来，我们计划把 A2T 用到更多人的演示上，让模型从多样的做法中学习。",
  "Demonstrations also set a ceiling. We plan to use RoboFM as the starting point for reinforcement learning, so that it can improve through its own attempts and corrections, and spend long reasoning only on the decisions that need it.":
    "演示本身也有上限。我们计划以 RoboFM 为起点进行强化学习，让它在反复尝试和纠错中持续进化，只在需要时才展开长推理。",
  "RoboFM is fine-tuned from Qwen4-35A3. Robot videos are sped up as marked.":
    "RoboFM 由 Qwen4-35A3 微调而来。机器人视频经过加速，倍速见画面标注。",
  "Overview film: the goal, why training data is scarce, how A2T turns 30,000 hours of demonstrations into reasoning trajectories, the results and the potential":
    "概览影片：目标、训练数据为何稀缺、A2T 如何把 3 万小时演示变成推理轨迹、结果与潜力",
  "Film chapters":
    "影片章节",
  "Real-robot tasks":
    "真机任务",
  "Reasoning steps":
    "推理步骤",
  "Playback speed":
    "播放速度",
  "Simulated kitchen: the arm picks food up from the counter and drops it into a blender":
    "仿真厨房：机械臂从台面抓起食材，放进搅拌机",
  "Simulated kitchen: the robot drives its base to an open fridge and pushes the door shut":
    "仿真厨房：机器人移动到打开的冰箱旁，把门推合",
  "“Find the book related to a movie starring Anne Hathaway. Pick it up and place it on the shelf.”":
    "“找到和安妮·海瑟薇主演的电影有关的书，拿起来放到书架上。”",
  "“Grip the round handle on the top drawer, then open the top drawer. Then place the screwdriver on the cabinet in the drawer. Finally, close the drawer.”":
    "“握住上层抽屉的圆形把手，打开上层抽屉。然后把柜子上的螺丝刀放进抽屉里。最后关上抽屉。”",
  "“Weigh the most sour fruit.”":
    "“称一称最酸的水果。”",
  "“Wipe the water in the plate.”":
    "“擦干盘子里的水。”",
  "Copied":
    "已复制",
  "Selected, press Ctrl or ⌘ + C":
    "已选中，请按 Ctrl 或 ⌘ + C",
  "Copy BibTeX":
    "复制 BibTeX",
  "RoboTwin has 50 episodes and RoboCasa 104.":
    "RoboTwin 测试 50 次，RoboCasa 测试 104 次。",
  "We kept demonstrations with missed grasps, including the correction that follows, so the model sees the whole loop: act, notice the failure, try again. Trained on these recovery trajectories alone, the base model gains 8.0 points on RoboTwin and 9.6 on mobile RoboCasa tasks.":
    "抓空了的演示，我们连同随后的纠正一起保留下来，让模型看到完整的闭环：执行、发现失败、再试一次。只用这些纠错轨迹训练，基座模型在 RoboTwin 上提高 8.0 个百分点，在 RoboCasa 移动任务上提高 9.6 个百分点。",
  "Different sources help in different places. Multi-source trajectories add the most on non-mobile RoboCasa tasks, 9.6 points. The full mixture, which adds agent rollouts and auxiliary data, beats the base model on every row.":
    "不同来源的数据，帮助也不同。多来源轨迹对 RoboCasa 非移动任务帮助最大，提高 9.6 个百分点。完整混合还加入了 Agent 交互记录和辅助数据，在表中每一项上都超过基座模型。",
  "Recovery only":
    "仅纠错轨迹",
  "Multi-source only":
    "仅多来源轨迹",
  "Full mixture":
    "完整混合",
  "Success rate (%). Blue: above the base model. Small figures: change from the base model, in percentage points. Each mix is fine-tuned separately from the base model. These comparisons use fewer episodes than the main results, so the numbers differ slightly.":
    "成功率（%）。蓝色为高于基座模型。小字为相对基座模型的变化，单位为百分点。每种数据组合都从基座模型单独微调。这组对比的测试次数少于主要结果，因此数值略有出入。",
  "Action demonstration":
    "动作演示",
  "Agentic trajectory":
    "Agent 轨迹",
  "Four frames of a simulated arm swapping two T-shaped blocks":
    "仿真机械臂交换两个 T 形块的四帧画面",
  "Where is the blue T? Zoom in.":
    "蓝色 T 在哪里？放大看看。",
  "Match it in both views to get its position.":
    "在两个画面里匹配它，算出位置。",
  "It is within reach. Grasp it and lift.":
    "位置可达，夹住并提起来。",
  "Did the block rise with the gripper?":
    "积木跟着夹爪升起来了吗？",
  "RoboFM-A2T takes a recorded demonstration, here swapping two T-shaped blocks, and returns a multi-turn trajectory in which each tool call comes with its reasoning. Signal curves and example turns are illustrative.":
    "RoboFM-A2T 把录下的演示（这里的例子是交换两个 T 形块）转化为多轮轨迹，每次工具调用都配有推理。信号曲线和示例轮次仅为示意。",
  "Demonstration":
    "演示",
  "decision intervals":
    "决策区间",
  "Video":
    "视频",
  "Eight frames of a simulated arm swapping two T-shaped blocks. The third, fifth and seventh are key frames.":
    "仿真机械臂交换两个 T 形块的八帧画面，第三、五、七帧为关键帧。",
  "Gripper":
    "夹爪",
  "open":
    "张开",
  "closed":
    "闭合",
  "Split at":
    "切分点",
  "Contact":
    "接触",
  "Release":
    "松开",
  "Interval":
    "区间",
  "six fixed facts":
    "六项固定事实",
  "The blue T, masked, beside the red T on the table":
    "桌上的蓝色 T（带掩码）和红色 T",
  "Start view":
    "起始画面",
  "The gripper holds the blue T, masked, next to the red T":
    "夹爪夹着蓝色 T（带掩码），旁边是红色 T",
  "Next target":
    "下一目标",
  "Object":
    "对象",
  "masked target":
    "掩码标出的目标",
  "Scene":
    "场景",
  "hand and object state":
    "手与物体的状态",
  "pose and grip change":
    "位姿和夹爪的变化",
  "current phase":
    "当前所处阶段",
  "Intent":
    "意图",
  "why the robot moves":
    "机器人为何这样动",
  "what is unconfirmed":
    "还有什么没确认",
  "Inserted query":
    "补上的查询",
  "Recorded action":
    "录下的动作",
  "Get views, zoom in":
    "获取视角，放大查看",
  "Measure":
    "测量",
  "Match and triangulate":
    "匹配并三角定位",
  "Check":
    "核查",
  "Test target poses":
    "测试目标位姿",
  "Replay the motion":
    "重放录下的动作",
  "Confirm the outcome":
    "确认结果",
  "<b>Recheck</b> when evidence is missing, outdated or ambiguous. Otherwise, <b>reuse it</b>.":
    "证据缺失、过时或有歧义时<b>重新核查</b>，否则<b>直接沿用</b>。",
  "Tool calls":
    "工具调用",
  "explained decisions":
    "有理由的决策",
  "Evidence so far":
    "目前的证据",
  "Task, views, recent turns":
    "任务、画面、最近几轮",
  "Fixed tool call":
    "已确定的工具调用",
  "Later results: hidden":
    "之后的结果：不可见",
  "Rationale":
    "推理",
  "<b>Query:</b> what is unknown?":
    "<b>查询：</b>还不知道什么？",
  "<b>Action:</b> what supports it?":
    "<b>动作：</b>依据是什么？",
  "Evidence":
    "证据",
  "Reason":
    "推理 ",
  "A2T trajectories":
    "A2T 轨迹",
  "verified, with recovery":
    "经过核验，含纠错",
  "Agent rollouts":
    "Agent 交互记录",
  "online interaction":
    "在线交互",
  "Auxiliary data":
    "辅助数据",
  "localization, visual QA, video":
    "定位、视觉问答、视频",
  "RoboFM-A2T splits a demonstration into decision intervals, here from swapping two T-shaped blocks. It grounds each interval in six facts and adds the queries an agent would need around the recorded actions. A vision-language model (VLM) then explains each call from the evidence available at that turn. Signal curves and object masks are illustrative.":
    "RoboFM-A2T 把演示切成一个个决策区间，这里的例子是交换两个 T 形块。它为每个区间确定六项事实，并在录下的动作前后补上 Agent 需要的查询，再由视觉语言模型（VLM）根据当时已有的证据解释每次调用。信号曲线和物体掩码仅为示意。",
  "The model did not learn a short style: trained on one-sentence reasons of about 40 tokens, it still writes 2,137 per turn. Trained to reason as an agent does, it writes 22.7% fewer, does better on RoboTwin and matches on RoboCasa.":
    "模型没有学会简短的写法：用约 40 个 token 的一句话理由训练，实际使用时每轮仍会写出 2,137 个。改用 Agent 式推理训练后，推理 token 少了 22.7%，RoboTwin 成功率更高，RoboCasa 持平。",
  "Mean task success (%) over RoboDojo, LIBERO, RoboTwin and the two RoboCasa settings, by active parameters per token (log scale). LLM-based agents only.":
    "RoboDojo、LIBERO、RoboTwin 和两项 RoboCasa 测试的平均成功率（%），横轴为处理每个 token 时激活的参数量（对数刻度）。只比较基于 LLM 的 Agent。",
  "Proprietary":
    "未公开",
  "Pareto frontier":
    "帕累托前沿",
  "+13.8 points":
    "+13.8 个百分点",
  "Mean success (%)":
    "平均成功率（%）",
  "LIBERO":
    "LIBERO",
  "RoboDojo":
    "RoboDojo",
  "RoboTwin":
    "RoboTwin",
  "on OOD":
    "OOD 上",
  "OOD":
    "OOD",
  "Success relative to GPT-6 Astra. RoboFM scores 65 on LIBERO, 106 on RoboDojo and 85 on RoboTwin, then 60 and 40 on the RoboCasa settings outside its training. PEAR falls from 97 on LIBERO to 9, 2 and 3 outside its training. OpenETA falls from 92 to 0, 3, 8 and 11.":
    "相对 GPT-6 Astra 的成功率。RoboFM 在 LIBERO 为 65，RoboDojo 为 106，RoboTwin 为 85，训练之外的两项 RoboCasa 为 60 和 40。PEAR 从 LIBERO 的 97 降到训练之外的 9、2 和 3。OpenETA 从 92 降到 0、3、8 和 11。",
  "Benchmarks in training":
    "训练过的评测",
  "Out of distribution (OOD)":
    "分布外（OOD）",
  "Success relative to GPT-6 Astra (%). OOD shows the average over the benchmarks each agent never trained on, and the callout is the drop from its LIBERO level. Fast-RUA is left out because none of these benchmarks is outside its training.":
    "相对 GPT-6 Astra 的成功率（%）。“OOD”为各 Agent 从未训练过的评测的平均值，图中标注的是与其 LIBERO 水平相比的降幅。这些评测都不在 Fast-RUA 的训练范围之外，因此未列出。"
};

// Reasoning captions, in the same order as assets/traces.js
window.ZH_STEPS = {
  whiteboard: [
    "白板上写着 AGI，我要的是 AI。",
    "要不要把白板擦干净，重新写 AI？",
    "等等，A 和 I 已经在上面了。",
    "只擦掉中间的 G，剩下的就是 AI。",
    "用什么来擦 G 呢？",
    "那个白色物体的形状像鼠标。",
    "它放在白板旁边，可能是板擦。",
    "腕部画面里的 AGI 是倒着的。",
    "我用板擦擦掉 G，保留 A 和 I。",
    "在两个画面里定位板擦。",
    "几个字母算出的板面高度一致吗？",
    "不一致。G 处 25 mm，A 处 69 mm，说明有噪声。",
    "只有这块白色物体能当工具。",
    "转动夹爪可能会碰到白板。",
    "先原地转好，再横向移动。",
    "板擦的位置可能有 1–2 cm 的偏差。",
    "用腕部相机从上方检查对准情况。",
    "夹爪对准板擦中心了吗？",
    "板擦这一边宽 7 cm，放得进 8.5 cm 的开口。",
    "差不多了，TCP 在 X 方向只差 2 mm。",
    "夹爪还是 98.8% 张开吗？",
    "对，仍然是 98.8%。试着完全闭合。",
    "夹爪夹住了板擦靠上的部分。",
    "夹得这么浅，能提起来吗？",
    "可以，板擦跟着夹爪升起来了。",
    "定位 G 的两条射线相差 23 mm。",
    "悬停在 G 上方，重新测量。",
    "板擦挡住了腕部画面。",
    "改用固定相机，假设板面高度为 25 mm。",
    "压得太重可能会松脱。",
    "可能还有 5 mm 的空隙。",
    "沿 Y 方向擦可能会碰到 I。",
    "沿 X 方向擦，保持 47 mm 高度接触板面。",
    "G 看起来没了，但也可能是被板擦挡住了。",
    "抬起来看看，需要再擦一遍吗？",
    "需要。固定相机显示整个 G 都还在。",
    "是不是没对准 G 的中心？",
    "有可能，可能偏了 27 mm。",
    "但即使这样，也该擦掉 G 的大部分。",
    "对准 Y = 33 mm，板擦应该能盖住 G。",
    "把 TCP 降到 45 mm，接触板面。",
    "横向擦 8 cm，再往回擦 6 cm。",
    "抬起板擦，看看有什么变化。",
    "擦了两遍，G 依然完整。",
    "47 mm 和 45 mm 是不是都太高了？",
    "继续往下，直到看见板擦贴到板面。",
    "现在板擦看起来和板面贴平了。",
    "TCP 保持在 32 mm，沿 X 方向擦。",
    "这样离 A 还有 21 mm，离 I 还有 14 mm。",
    "别让板擦翘起来。",
    "夹爪略微合拢，从 70.2% 变为 69.8%。",
    "这说明有接触或摩擦。",
    "G 不见了。",
    "I 旁边好像有个小点，中间真的干净了吗？",
    "抬高手臂，看得更清楚些。",
    "对，32 mm 有效，之前两遍都太高了。",
    "停在这里，可能会再次碰到白板。",
    "把板擦放回白板外，原来的位置。",
    "先让它落在桌面上，再松开。",
    "张开夹爪，同时稍微抬起。",
    "夹爪已经张开。板擦在桌上吗？",
    "往后退，看清白板和板擦。",
    "是的，板擦回到桌上了，A 和 I 都没变。",
    "从固定相机看，中间的空隙显得很小。",
    "会不会还留着 G 的淡淡痕迹？",
    "垂直往下看，A 和 I 之间还有没有墨迹。",
    "两个画面里，中间都是空白的。",
    "放大看看，还有淡墨迹吗？",
    "AI 清晰，中间干净。任务完成。"
  ],
  books: [
    "哪本书和安妮·海瑟薇主演的电影有关？",
    "她主演过《穿普拉达的女王》。",
    "这本时尚书 PRADA 和片名对得上。",
    "我要把书提起来，放进右边的书架。",
    "书是立着的还是平放的？",
    "从正面看看书和书架。",
    "是立着的，从腕部相机能看到书脊。",
    "在两个画面里匹配顶部、封面和边缘。",
    "射线之间相差 3.7 到 4.9 cm。",
    "靠近一些，从上方看得更清楚。",
    "书的顶端离夹爪有多远？",
    "大约在夹爪下方 12 cm。",
    "对照书的上边缘检查手指位置。",
    "一侧指垫对准封面，另一侧对准封底。",
    "用固定相机看高度，用腕部相机看居中。",
    "沿 Y 移动 –43 mm，降到 178 mm。",
    "指垫跨在书的边缘两侧了吗？",
    "看起来居中，重叠 28 mm。闭合。",
    "指垫之间只有 9 mm，好像太薄了。",
    "试着提起来，书会跟上吗？",
    "没有。手空着升起来了，书还在原地。",
    "指垫可能从上边缘滑脱了。",
    "张开，这次降到 150 mm。",
    "夹住前后两面平整的封皮，覆盖整本厚度。",
    "现在比上边缘低多少？",
    "低了大约 4 cm。闭合，试着提一下。",
    "指垫之间约 38 mm，测试一下是否夹稳。",
    "这次书跟着夹爪升起来了。",
    "手保持高位，避开这排书。",
    "插槽在两块侧板之间。",
    "从上方往下看，找到插槽。",
    "书还夹着。开口在哪里？",
    "降低一些，看清书周围的开口。",
    "插槽就在侧板之间，书的正下方。",
    "把书引导到两块侧板之间。",
    "左边缘可能会露出来，往 +Y 方向移。",
    "从哪里开始下降？",
    "从 (69, 33, 30) cm 开始。",
    "书够低了吗，能放进书架吗？",
    "还在前挡板上方，再降 6 cm。",
    "书的下缘已经在前挡板后面了。",
    "书已经放进书架，松开。",
    "抬起并离开。",
    "书能稳稳留在书架上吗？",
    "可以。书立在架子里，花卉封面朝前。",
    "从这个角度看有点倾斜。",
    "书在两侧挡条之间，看起来放稳了。"
  ],
  weigh: [
    "有红苹果、橙子、黄柠檬和桃子。",
    "四种水果里，柠檬最酸。",
    "我要拿起它，放到电子秤上。",
    "两台相机朝向相反，左右顺序是反的。",
    "在固定相机里，它是左起第二个。",
    "放大，取得准确的像素位置。",
    "在两个画面里找到同一个柠檬。",
    "两个画面里都看到了，计算它的三维中心。",
    "电子秤具体在哪里？",
    "中心约在 (43, –3.5) cm，高约 5 cm。",
    "夹爪用什么角度能够到柠檬？",
    "从上往下抓可行，夹爪沿 Y 轴方向。",
    "加一个途经点，避免手腕碰撞。",
    "张开的夹爪对准柠檬了吗？",
    "对准了，柠檬和我的预测只差约 4 个像素。",
    "手指已经跨在柠檬两侧。",
    "合拢太早可能会把它推走。",
    "闭合前再检查一次对准情况。",
    "手指在两侧，现在闭合。",
    "夹爪停在 65% 开度，夹稳了吗？",
    "提起来，看柠檬是否跟上。",
    "提起来了，柠檬夹在两指之间。",
    "检查到秤中心的路线。",
    "所有位姿都可达，保持夹爪闭合。",
    "移到秤的上方，Z = 20 cm。",
    "柠檬看起来有点偏前。",
    "对照秤盘边缘检查一下。",
    "在秤盘上方了，分步下降。",
    "读数还是零，柠檬还没碰到秤。",
    "把手降到约 10 cm。",
    "柠檬离秤盘还有多远？",
    "大约 1.8 cm，只降 1.5 cm。",
    "柠檬落在秤上了吗？",
    "已经接触或非常接近，松开。",
    "秤显示重量了吗？",
    "显示了。我从柠檬上方抬起离开。",
    "同时检查柠檬和读数。",
    "在秤上了，看看数字。",
    "读数稳定吗？",
    "读数没变，最后再确认一次。",
    "读数稳定。柠檬在秤上，夹爪已经离开。",
    "柠檬重 15.1 g。"
  ],
  plate: [
    "水里有一块白色的东西。",
    "是纸巾，还是反光？",
    "纸盒里露出一张纸巾，可以抽出来。",
    "我要把水擦掉，再检查盘子是否干了。",
    "先放大看盘子和纸盒。",
    "中间那块深色的就是水。",
    "有一张纸从开口处露出来。",
    "纸尖大约在像素 (197, 300)。",
    "定位水、纸尖和盘沿。",
    "测试接近纸盒和盘子的路线。",
    "张开夹爪，移到纸盒上方。",
    "用两台相机一起看纸巾。",
    "纸片相对夹爪在哪里？",
    "腕部画面里，纸尖在 TCP 上方。",
    "从纸尖沿着纸巾找到开口。",
    "射线相差 2 到 4 cm，试试不同的接近方式。",
    "两个夹持方向都可行。",
    "纸面正对着我，沿 Y 方向闭合。",
    "能让手指对准纸片吗？",
    "用纸盒中心帮助定位纸尖。",
    "纸尖应该能放进两指之间。",
    "纸片现在在哪里？",
    "纸尖在 (300, 440) 附近，再降一点。",
    "TCP 标记落在纸片上，纸尖朝左。",
    "它在两指之间，还留有一点间隙。",
    "夹住纸巾，别推动纸盒。",
    "开度 9.3 mm，说明可能夹到了。",
    "抬高 6 cm，纸巾跟上来了吗？",
    "跟上来了，手指夹着纸巾把它抽了出来。",
    "抬高到不碰纸盒的高度。",
    "对准盘子里的水的上方。",
    "纸巾末端垂在水附近。",
    "降低 5 cm，让纸尖落下去。",
    "纸尖靠近盘子了，碰到水了吗？",
    "还没有。沿 –X 拉 6 cm，再降 2 cm。",
    "从固定相机看，深色区域变小了。",
    "纸巾挡住了一部分水渍。",
    "抬起纸巾，水没了吗？",
    "没有，深色的地方还在。",
    "找出中间剩下的水。",
    "把中心和四条边投影到 15 mm 高的平面上。",
    "算出来沿 Y 方向宽约 8.6 cm。",
    "纸巾得压在水上才行。",
    "纸巾垂在盘子左侧附近。",
    "沿 Y 擦 85 mm，下压 5 mm 保持接触。",
    "抬起来检查，这一下把水擦掉了吗？",
    "没有，两个画面里都还能看到水渍。",
    "降到水渍上方 10 cm。",
    "用侧面视角判断间距。",
    "纸尖似乎已经在盘内，挡住了水。",
    "保持这个高度，沿 Y 拖动。",
    "反方向再擦回来。",
    "抬起纸巾，再看一次。",
    "擦了两下，水还在。",
    "纸巾看起来变窄了，是折起来了吗？",
    "像是折成了一条，试着降到 70 mm。",
    "绕着手指折叠，可能让更多纸面展开。",
    "压住纸巾，沿 Y 方向擦。",
    "再从中间擦回来。",
    "抬起纸巾，水怎么样了？",
    "能看到一条折痕，盘面的斑点看起来很均匀。",
    "那块光滑的深色椭圆消失了。",
    "颜色较深的痕迹可能还是水渍。",
    "移到一边，别让纸巾挡住盘子。",
    "那块痕迹现在没那么明显了。",
    "这是水，还是盘子本身的纹理？",
    "换个方向，沿 X 擦。",
    "再压低一点，到 65 mm，保证接触。",
    "手指应该刚好停在盘沿上方。",
    "沿 X 向前 6 cm。",
    "往回 12 cm，稍微偏移，擦得更宽。",
    "抬起离开，检查盘子。",
    "从两个角度检查盘面。",
    "那个白点是反光，深色区域已经没了。",
    "较深的地方像是纹理或阴影。",
    "从低角度看，中间仍然偏暗。",
    "为了稳妥，再擦一遍。",
    "夹紧纸巾，别让它再弄湿盘子。",
    "沿 –Y 擦 11 cm。",
    "往回 16 cm，擦到另一半。",
    "把纸巾移到一边，盘子看起来怎么样？",
    "在固定相机里检查盘子。",
    "第一张画面里的深色椭圆已经没了。",
    "中心偏左还有一块略深的痕迹。",
    "从上方看，斑点和盘沿一致。",
    "最后再低低地擦一遍，清掉残留的水。",
    "把纸巾移回中间。",
    "沿 –Y 擦 12 cm。",
    "最后抬起一次，还有水吗？",
    "仔细看盘子本身。",
    "纸巾已经移开，没有看到光滑的深色水渍。",
    "俯视画面显示的是盘子的天然纹理。",
    "水和它的白色反光都没了。",
    "在盘子外松开纸巾。",
    "纸巾在桌上，夹爪是空的。",
    "盘子干了，手臂也离开了。"
  ],
  drawer: [
    "螺丝刀看起来已经在柜子上面了。",
    "如果它一直留在上面，最后为什么要关抽屉？",
    "只有把工具放进去，关抽屉才说得通。",
    "我要拉上面的黄铜把手，把抽屉打开。",
    "然后把工具放进去，再关上抽屉。",
    "螺丝刀在绿色方块旁边。",
    "边缘能看到两个黄铜把手。",
    "在不同画面里匹配上下两个把手。",
    "两个把手的 X 和 Y 应该相同，高度不同。",
    "算出 67 和 20 mm，都偏低。检查一下柜角。",
    "能水平夹住上面的把手吗？",
    "可以，所有位姿都可达。先移到柜子上方。",
    "在空中旋转，保持夹爪张开。",
    "换了角度，重新找到把手。",
    "先下降，手指保持张开。",
    "画面里夹爪的轴线现在朝上。",
    "张开手指向前移动。",
    "上面的把手和 TCP 高度接近。",
    "把手球头应该在 Y –97 mm 附近。",
    "再靠近一些，让把手位于两指之间。",
    "在这个腕部画面里，右就是上。",
    "夹爪稍微抬高，对准把手中心。",
    "手臂不动，夹住把手。",
    "黄铜把手在两指之间。",
    "拉 6 cm，抽屉跟着动吗？",
    "动了，现在能看到抽屉面板。",
    "再拉开一些，给螺丝刀留出空间。",
    "打开了约 13 cm，能看到里面。",
    "原地松开，避免碰动抽屉。",
    "把手已松开，抬起离开。",
    "转动手腕，从上往下看。",
    "夹爪该怎样对准螺丝刀？",
    "应该横着夹住杆身，先测量它的轴线。",
    "带棱纹的手柄和金属杆斜着放。",
    "绿色方块还在旁边。",
    "匹配手柄和尖端，找出工具的轴线。",
    "夹不好可能会把工具推开。",
    "从上方重新确定手柄和尖端。",
    "把腕部像素投影到 124 mm 高的手柄平面。",
    "用固定相机交叉验证这个平面。",
    "两次估计在 Y 方向相差 15 mm，哪个夹爪角度合适？",
    "横向夹住手柄，与 +X 约成 38°，从 20 cm 高接近。",
    "从上方检查对准情况。",
    "用同一平面检验手柄像素。",
    "近距离画面算出手柄在 X 471 mm。",
    "X 方向修正 27 mm，Y 方向修正 7 mm。",
    "手柄现在在哪里？",
    "正好在 TCP 轴线上，先降到 132 mm。",
    "手柄在两指之间。",
    "再降最后 12 mm。",
    "闭合到 25%，夹爪碰到了吗？",
    "碰到了，29% 的开度符合手柄宽度。",
    "抬高 5 cm，拿到工具了吗？",
    "绿色方块还在托盘里。",
    "拿到了，两指之间能看到带棱纹的手柄。",
    "先垂直抬起，再横向搬运。",
    "保持同样的角度，移到打开的抽屉上方。",
    "从上方能看到抽屉底板。",
    "定位四角，确定从哪里放下工具。",
    "已经接近中心，边下降边调整。",
    "正面看高度，上方看位置。",
    "在 110 mm 处，有东西挡着吗？",
    "没有明显接触，再降 15 mm。",
    "开度从 29% 缩到 14%，手柄可能滑了。",
    "在这里张开，让工具落进抽屉。",
    "张开的夹爪之间能看到手柄和杆身。",
    "抬起离开，螺丝刀在里面吗？",
    "在，两个画面都显示它在上层抽屉里。",
    "现在重新找到金色把手。",
    "回到把手的途中旋转 38°。",
    "手指避开抽屉面板。",
    "把手在两指之间吗？",
    "在，已经居中，小心下降。",
    "没有阻挡，闭合到 25%。",
    "先推 7 cm，再检查。",
    "关上了一部分，露出的抽屉变少了。",
    "改用小一点的推力，推 55 mm。",
    "面板看起来几乎齐平了。",
    "松开把手。",
    "先离开抽屉，再抬起。",
    "手已离开，检查结果。",
    "面板齐平，柜顶只剩下方块。",
    "把手和预测的关闭位置吻合吗？",
    "吻合。(320, ~230) 接近 (316, 226)，抽屉关好了。"
  ]
};
