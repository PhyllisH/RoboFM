// Chinese version. Each English text on the page maps to its translation.
// If the English in index.html changes, update the matching line here, or that text stays in English.
window.ZH = {
  "We introduce <strong>RoboRFM</strong>, an open-weight robot foundation model that looks, reasons, acts through tool calls, and checks its own work. It activates only 3B of its 35B parameters. Given a request it was never trained on, it works out what the request leaves unsaid, notices when a grasp or a wipe has failed, and tries again.":
    "我们推出 <strong>RoboRFM</strong>，一个开放权重的机器人基础模型。它会观察、推理、调用工具执行动作，还会检查自己做得对不对。它共有 35B 参数，每次只激活其中的 3B。遇到没练过的任务，它会补全指令里没说的部分；没抓好、没擦净，它看得出来，会再试一次。",
  "RoboRFM learns from demonstrations that already exist. Most robot datasets record how the arm moved, and rarely why. <strong>RoboRFM-A2T</strong> (Action-to-Trajectory) reconstructs those missing decisions, turning recorded actions into agentic trajectories with reasoning. We applied it to 3.85 hours of demonstrations and mixed the result with agent rollouts and auxiliary data.":
    "RoboRFM 从已有的演示中学习。大多数机器人数据集只记录了机械臂怎么动，却很少说明为什么这样动。<strong>RoboRFM-A2T</strong>（Action-to-Trajectory）还原缺失的决策过程，把动作演示转化为带推理的智能体轨迹。我们用它处理了 3.85 小时的演示，再混入 Agent 交互记录和辅助数据。",
  "RoboRFM beats its base model, Qwen4-35A3, on LIBERO, RoboTwin, RoboDojo and RoboCasa. In RoboCasa kitchens it never saw in training, success on non-mobile tasks rises from <strong>30.8%</strong> to <strong>44.2%</strong>. On RoboDojo it reaches <strong>23.8%</strong>, against GPT-6 Astra’s published 20.4%.":
    "在 LIBERO、RoboTwin、RoboDojo 和 RoboCasa 上，RoboRFM 都超过了基座模型 Qwen4-35A3。进入训练中从未见过的 RoboCasa 厨房，非移动操作的成功率从 <strong>30.8%</strong> 提高到 <strong>44.2%</strong>。在 RoboDojo 上，它的成功率为 <strong>23.8%</strong>，GPT-6 Astra 公布的结果为 20.4%。",
  "<strong>It fills in what the request leaves out.</strong> Asked for a book related to a film starring Anne Hathaway, the model <button class=\"jump\" data-j=\"books,5.5\">recalls <em>The Devil Wears Prada</em></button> and picks the book marked “PRADA”. Asked to weigh the most sour fruit, it <button class=\"jump\" data-j=\"weigh,4\">settles on the lemon</button>. The drawer instruction can be read two ways, with the screwdriver ending up on the cabinet or inside the drawer. The model asks <button class=\"jump\" data-j=\"drawer,6.5\">why it would be told to close the drawer</button> if the tool stayed on top.":
    "<strong>指令没说的，它自己补上。</strong>要找一本和安妮·海瑟薇主演的电影有关的书，模型<button class=\"jump\" data-j=\"books,5.5\">想到了《穿普拉达的女王》</button>，选中了印着“PRADA”的那本。要称最酸的水果，它<button class=\"jump\" data-j=\"weigh,4\">选了柠檬</button>。抽屉任务的指令有两种理解：螺丝刀可以留在柜子上，也可以放进抽屉里。模型反问自己：如果工具一直留在上面，<button class=\"jump\" data-j=\"drawer,6.5\">最后为什么要关抽屉</button>？",
  "<strong>It notices when something did not work.</strong> The first grasp on the book comes up empty. RoboRFM <button class=\"jump\" data-j=\"books,51\">sees that the book stayed put</button>, reasons that the pads slipped off the top edge, and <button class=\"jump\" data-j=\"books,55.5\">goes in lower</button>. On the whiteboard, it <button class=\"jump\" data-j=\"whiteboard,110\">finds the G intact after two passes</button> and changes the height of the eraser.":
    "<strong>没做成，它看得出来。</strong>第一次抓书，抓了个空。RoboRFM <button class=\"jump\" data-j=\"books,51\">发现书还在原地</button>，推断是指垫从书的上边缘滑脱了，于是<button class=\"jump\" data-j=\"books,55.5\">降低高度再抓</button>。擦白板时，它<button class=\"jump\" data-j=\"whiteboard,110\">擦了两遍，发现 G 依然完整</button>，便调整了板擦的高度。",
  "<strong>It checks before calling a job finished.</strong> While drying the plate, the model lifts the tissue after each stroke and <button class=\"jump\" data-j=\"plate,96.5\">looks for water that remains</button>. Later it has to decide whether a dark patch is <button class=\"jump\" data-j=\"plate,169.5\">water or the plate’s own texture</button>, and views it from another angle.":
    "<strong>确认做好了，才算完成。</strong>擦盘子时，模型每擦一下就抬起纸巾，<button class=\"jump\" data-j=\"plate,96.5\">看看还有没有水</button>。后来它还要判断一块深色痕迹<button class=\"jump\" data-j=\"plate,169.5\">是水，还是盘子本身的纹理</button>，于是换了个角度再看。",
  "Watch film":
    "观看影片",
  "Motivation":
    "动机",
  "Plenty of demonstrations, very little reasoning":
    "演示很多，推理很少",
  "Ask a robot to turn “AGI” into “AI” on a whiteboard. It has to see that only the G must go, find something to erase it with, and notice when a wipe has left the letter intact. The task takes a loop of looking, reasoning, acting and checking.":
    "让机器人把白板上的“AGI”变成“AI”，它要看出只需擦掉 G，找到能擦的工具，还要发现哪一次没有擦掉。完成这个任务，靠的是观察、推理、执行、检查的闭环。",
  "Training a model to work this way takes examples of the whole loop, and those are scarce. Demonstrations are not: we estimate that roughly 30,000 hours already exist. But they hold only images and motion, without the questions, measurements and decisions in between.":
    "要让模型学会这样做事，需要包含完整闭环的数据，而这种数据很稀缺。演示却不缺：据我们估算，现有的机器人演示约有 3 万小时。但它们只有画面和动作，没有中间的问题、测量和决策。",
  "So we asked: <strong>can we reconstruct the missing reasoning from demonstrations that already exist?</strong>":
    "于是我们想问：<strong>能不能从已有的演示中，还原缺失的推理？</strong>",
  "Findings":
    "发现",
  "What comes next":
    "下一步",
  "Citation":
    "引用",
  "A <b>3B-active</b> robot model that reasons through unseen tasks, with closed-loop failure recovery.":
    "<b>3B</b> 激活 RoboRFM 用 3.85 小时演示合成训练轨迹，<span class=\"keep\">RoboDojo 逼近 GPT-6 Astra，</span><span class=\"keep\">OOD 泛化暴涨 23.07</span>",
  "That loop of looking, reasoning and acting is what most robot datasets leave out. They record how the arm moved, and rarely why. We built <strong>RoboRFM-A2T</strong> (Action-to-Trajectory), a pipeline that reconstructs the missing decisions from existing demonstrations, and used it to train <strong>RoboRFM</strong>, an open-weight robot foundation model.":
    "大多数机器人数据集缺的，正是这种“观测—推理—执行”的闭环。它们记录了机械臂怎么动，却很少说明为什么这样动。我们开发了 <strong>RoboRFM-A2T</strong>（Action-to-Trajectory），从现有演示中还原缺失的决策过程，并用它训练出开放权重的机器人基础模型 <strong>RoboRFM</strong>。",
  "Asked for a book related to a film starring Anne Hathaway, the model <button class=\"jump\" data-j=\"books,5.5\">recalls <em>The Devil Wears Prada</em></button> and picks the book marked “PRADA”. Asked to weigh the most sour fruit, it <button class=\"jump\" data-j=\"weigh,4\">settles on the lemon</button>. The drawer instruction can be read two ways, with the screwdriver ending up on the cabinet or inside the drawer. The model asks <button class=\"jump\" data-j=\"drawer,6.5\">why it would be told to close the drawer</button> if the tool stayed on top.":
    "要找一本和安妮·海瑟薇主演的电影有关的书，模型<button class=\"jump\" data-j=\"books,5.5\">想到了《穿普拉达的女王》</button>，选中了印着“PRADA”的那本。要称最酸的水果，它<button class=\"jump\" data-j=\"weigh,4\">选了柠檬</button>。抽屉任务的指令有两种理解：螺丝刀可以留在柜子上，也可以放进抽屉里。模型反问自己：如果工具一直留在上面，<button class=\"jump\" data-j=\"drawer,6.5\">最后为什么要关抽屉</button>？",
  "The first grasp on the book comes up empty. RoboRFM <button class=\"jump\" data-j=\"books,51\">sees that the book stayed put</button>, reasons that the pads slipped off the top edge, and <button class=\"jump\" data-j=\"books,55.5\">goes in lower</button>. On the whiteboard, it <button class=\"jump\" data-j=\"whiteboard,110\">finds the G intact after two passes</button> and changes the height of the eraser.":
    "第一次抓书，抓了个空。RoboRFM <button class=\"jump\" data-j=\"books,51\">发现书还在原地</button>，推断是指垫从书的上边缘滑脱了，于是<button class=\"jump\" data-j=\"books,55.5\">降低高度再抓</button>。擦白板时，它<button class=\"jump\" data-j=\"whiteboard,110\">擦了两遍，发现 G 依然完整</button>，便调整了板擦的高度。",
  "While drying the plate, the model lifts the tissue after each stroke and <button class=\"jump\" data-j=\"plate,96.5\">looks for water that remains</button>. Later it has to decide whether a dark patch is <button class=\"jump\" data-j=\"plate,169.5\">water or the plate’s own texture</button>, and views it from another angle.":
    "擦盘子时，模型每擦一下就抬起纸巾，<button class=\"jump\" data-j=\"plate,96.5\">看看还有没有水</button>。后来它还要判断一块深色痕迹<button class=\"jump\" data-j=\"plate,169.5\">是水，还是盘子本身的纹理</button>，于是换了个角度再看。",
  "<strong>Place the blue T where the red T was</strong>":
    "<strong>把蓝色 T 放到红色 T 原来的位置</strong>",
  "<code>crop_camera</code>3× crop":
    "<code>crop_camera</code>放大 3 倍",
  "<code>check_tcp_pose_<wbr>reachable</code>All 3 reachable":
    "<code>check_tcp_pose_<wbr>reachable</code>3 个位姿都可达",
  "<code>act_batch × 2</code>Place and release":
    "<code>act_batch × 2</code>放下并松开",
  "<code>observation_<wbr>batch</code>Check the result":
    "<code>observation_<wbr>batch</code>检查结果",
  "The red T has moved. I’ll match its <strong>left tip</strong> in the head and wrist views. … I’ll <strong>turn and lower</strong> the blue T. I’ll <strong>open the jaws</strong> …":
    "红色 T 已经移动了。我要在头部和腕部画面里匹配它的<strong>左端</strong>。……我会<strong>转动并降低</strong>蓝色 T，再<strong>张开夹爪</strong>……",
  "Verify, mix and balance tokens, then fine-tune Qwen4-35A3 into <strong>RoboRFM</strong>.":
    "核查、混合数据并平衡 token，再把 Qwen4-35A3 微调成 <strong>RoboRFM</strong>。",
  "<strong>On RoboDojo, its 23.8% also outperforms GPT-6 Astra’s published 20.4%.</strong> LIBERO, RoboTwin and RoboDojo contribute trajectories to training. RoboCasa contributes none, so it is the <strong>out-of-distribution (OOD)</strong> test. RoboRFM completes <strong>23 of 52</strong> non-mobile tasks there, up from 16. The mobile tasks also need the robot to drive its base, which our trajectories never show.":
    "<strong>在 RoboDojo 上，RoboRFM 的成功率为 23.8%，GPT-6 Astra 公布的结果为 20.4%。</strong>训练轨迹来自 LIBERO、RoboTwin 和 RoboDojo，没有用过任何 RoboCasa 轨迹，因此 RoboCasa 是<strong>分布外（OOD）</strong>测试。RoboRFM 在 52 次非移动操作中成功了 <strong>23 次</strong>，基座模型为 16 次。移动任务还要求机器人移动底座，而训练轨迹里从未出现过底座控制。",
  "Out of distribution (OOD): <b>+13.4 points</b> over the base model":
    "分布外（OOD）：比基座模型高 <b>13.4 个百分点</b>",
  "<b>Non-mobile</b>Move food from the counter to the blender.":
    "<b>非移动操作</b>从台面抓起食材，放进搅拌机。",
  "<b>Mobile</b>Drive to the fridge and push the door shut.":
    "<b>移动操作</b>开到冰箱旁，把门推合。",
  "<strong>3B</strong> <span>active parameters are enough for RoboRFM to outperform previous 27B robot-use agents</span>":
    "<strong>3B</strong> <span>激活参数，就让 RoboRFM 超过了此前的 27B 机器人 Agent</span>",
  "RoboRFM scores higher than <strong>all three 27B agents</strong> on RoboDojo, RoboTwin and both RoboCasa splits.":
    "在 RoboDojo、RoboTwin 和 RoboCasa 的两类任务上，RoboRFM 的成功率都高于<strong>全部三个 27B Agent</strong>。",
  "“I want ‘AI’ on the whiteboard.”":
    "“我想在白板上看到 AI。”",
  "Pause":
    "暂停",
  "Anonymous authors":
    "匿名作者",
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
  "Method":
    "方法",
  "Results":
    "结果",
  "Potential":
    "潜力",
  "Five real-world tasks it was never trained on":
    "五项没练过的真机任务",
  "We gave RoboRFM five requests on a robot setup that does not appear in its post-training data. There was no fine-tuning for the tasks or the arm. Pick a task, then click any thought to jump to that moment.":
    "我们换上后训练中没用过的真机，直接给 RoboRFM 下达五条指令，没有针对这些任务或这台机械臂做任何微调。选一项任务，再点击任意一步推理，就能跳到对应的画面。",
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
  "From actions to agentic trajectories with reasoning":
    "从动作到带推理的智能体轨迹",
  "A demonstration of swapping two blocks contains camera images and the coordinates the arm reached. What it lacks is how anyone got from the picture to those coordinates. Training a vision-language model on the raw motion gives it an answer with no working.":
    "以交换红蓝两块 T 形积木的位置为例，演示记录了相机画面和机械臂到达的坐标，却没说操作者是怎么根据画面确定这些坐标的。直接用原始动作训练视觉语言模型，就像只给答案，不给解题过程。",
  "RoboRFM-A2T starts from where the arm ended up and works backwards. It finds the key decisions, reconstructs the tool calls an agent would have needed, and writes the reasoning that connects each observation to the next call.":
    "RoboRFM-A2T 从机械臂最终到达的位置往回推：找出关键决策节点，补全 Agent 需要的工具调用，再写出从每次观测到下一次调用之间的推理。",
  "“Pick up the two T-shaped blocks, swap their positions, and place them back with the correct orientations.”":
    "“拿起两块 T 形积木，交换它们的位置，并按正确的朝向放回去。”",
  "Key frame extraction":
    "关键帧提取",
  "Pick the moments where a decision was made.":
    "选出做出决策的时刻。",
  "Blue T held":
    "夹着蓝色 T",
  "Blue T released":
    "松开蓝色 T",
  "Semantic grounding":
    "语义定位",
  "Work out what the motion was for, and what was still unknown.":
    "弄清这个动作要做什么，还有什么不确定。",
  "Subtask":
    "子任务",
  "Complete the swap":
    "完成换位",
  "Vision":
    "视觉",
  "Red T on the table":
    "红色 T 在桌上",
  "Motion":
    "动作",
  "Lower the blue T":
    "降低蓝色 T",
  "Local intent":
    "局部意图",
  "Uncertainty":
    "不确定性",
  "Where should the blue T land?":
    "蓝色 T 应该落在哪里？",
  "Tool chain reconstruction":
    "工具调用链重建",
  "Add the calls an agent would need, using the red tip as a reference.":
    "以红色 T 的左端为参照，补全 Agent 需要的调用。",
  "Low":
    "低位",
  "Low + turn":
    "低位 + 转动",
  "High":
    "高位",
  "Reasoning synthesis":
    "推理合成",
  "Write the thought before each call, from the task, views and earlier results only.":
    "只根据任务、画面和之前的结果，写出每次调用前的思考。",
  "Data curation and mixing":
    "数据筛选与混合",
  "RoboRFM-A2T on one simulated demonstration. The recording holds only images and motion. The pipeline rebuilds the question, the measurements and the reasoning behind placing the blue T.":
    "RoboRFM-A2T 处理一段仿真演示的过程。录像里只有画面和动作，A2T 还原了放置蓝色 T 背后的问题、测量和推理。",
  "Knowing how the recording ends makes it tempting to write reasoning that cheats. So for each step the pipeline only sees what was available at that moment: current views, up to four earlier turns, and a summary of progress. The result of the pending call and all later images are withheld. If the gripper closes out of sight, the grasp stays unconfirmed until a later observation settles it.":
    "已经知道结局，写推理时就容易“偷看答案”。所以在每一步，A2T 只能看到当时已有的信息：当前画面、最多前四轮交互和进度摘要。即将执行的调用结果和之后的画面都不可见。如果夹爪在画面外闭合，就先记为“未确认抓住”，直到后续观测给出证据。",
  "Agent rollouts":
    "Agent 交互记录",
  "A2T trajectories":
    "A2T 合成轨迹",
  "RoboRFM beats its base model on every benchmark, even in unseen kitchens":
    "每项评测都超过基座模型，包括没见过的厨房",
  "Base model (Qwen4-35A3)":
    "基座模型（Qwen4-35A3）",
  "LIBERO, CaPtain":
    "LIBERO，CaPtain",
  "LIBERO, RoboX":
    "LIBERO，RoboX",
  "RoboRFM outperforms GPT-6 Astra on RoboDojo":
    "RoboDojo 上，RoboRFM 逼近 GPT-6 Astra",
  "RoboRFM and its base model use 42 episodes; 18 of RoboRFM’s are not yet evaluated and count as failures. GPT-6 Astra’s 20.4% is its published score under the official protocol.":
    "RoboRFM 和基座模型各测 42 次；RoboRFM 有 18 次尚未评测，按失败计算。GPT-6 Astra 的 20.4% 为官方协议下的公布结果。",
  "On non-mobile tasks, in kitchens it never saw in training.":
    "非移动操作，厨房从未在训练中出现过。",
  "RoboCasa":
    "RoboCasa 非移动",
  "RoboCasa mobile":
    "RoboCasa 移动",
  "Task success rate (%), with RoboRFM’s gain over the base model in percentage points beside each benchmark. RoboRFM and its base use the same harness and the same number of episodes in each row. The mobile gain is a single episode.":
    "任务成功率（%），每项评测旁标出 RoboRFM 比基座模型高出的百分点。同一行中，RoboRFM 和基座模型使用相同的 Harness 和测试次数。移动任务只多成功 1 次。",
  "RoboRFM in RoboCasa kitchens it never trained on, with one successful run of each kind.":
    "RoboRFM 在从未训练过的 RoboCasa 厨房中操作，两类任务各选一次成功的运行。",
  "3B of 35B active":
    "35B 中仅激活 3B",
  "Fast-RUA, PEAR, OpenETA":
    "Fast-RUA、PEAR、OpenETA",
  "all 27B active, each":
    "各 27B，全部激活",
  "One square is 1 billion parameters. Filled squares are active for each token.":
    "一格代表 10 亿参数，实心格为处理每个 token 时激活的参数。",
  "(3B active)":
    "（激活 3B）",
  "Open agents":
    "开源 Agent",
  "(27B each)":
    "（各 27B）",
  "Task success rate (%) by benchmark. RoboRFM runs with RoboX; the other agents run with their own native interfaces. Episode counts differ: 42 to 52 per benchmark for RoboRFM, 52 to 250 for the other open agents.":
    "各评测的任务成功率（%）。RoboRFM 使用 RoboX，其他 Agent 使用各自的原生接口。测试次数不同：RoboRFM 每项 42 至 52 次，其他开源 Agent 每项 52 至 250 次。",
  "RoboRFM holds up on two harnesses, while two of the three agents do not":
    "换了 Harness，RoboRFM 依然稳定，三个 Agent 中有两个大幅下滑",
  "A harness is the interface between a model and the robot. RoboX takes structured tool calls, and CaPtain takes Python code run in a live session. The same RoboRFM checkpoint solves more than half of the LIBERO tasks on either one.":
    "Harness 是模型与机器人之间的接口。RoboX 接收结构化的工具调用，CaPtain 接收在实时会话中运行的 Python 代码。同一个 RoboRFM 检查点，用哪一个都能完成一半以上的 LIBERO 任务。",
  "Moved from their own interface to CaPtain, Fast-RUA drops from 89.5% to 18.5% and PEAR from 78.0% to 2.5%. OpenETA holds up, going from 74.0% to 64.5%, two points above RoboRFM.":
    "从自己的接口换到 CaPtain 后，Fast-RUA 从 89.5% 降到 18.5%，PEAR 从 78.0% 降到 2.5%。OpenETA 比较稳定，从 74.0% 降到 64.5%，仍比 RoboRFM 高 2 个百分点。",
  "Base model (Qwen4-35A3) and other agents":
    "基座模型（Qwen4-35A3）和其他 Agent",
  "Base model":
    "基座模型",
  "LIBERO success rate (%), grouped by harness. Compare scores within a group. RoboRFM’s training data includes both harnesses; we have not yet confirmed which harnesses the other agents saw in training. CaPtain scores use 40 tasks each. RoboX scores use 40 episodes; results for the other agents on RoboX will follow with the updated paper. The own-interface scores quoted in the text use 200.":
    "LIBERO 成功率（%），按 Harness 分组，请在同组内比较。RoboRFM 的训练数据包含两种 Harness；其他 Agent 训练时用过哪些，我们尚未确认。CaPtain 结果各测 40 项任务，RoboX 结果各测 40 次；其他 Agent 在 RoboX 上的结果将随论文更新补充。正文中各 Agent 使用自己接口的结果基于 200 次测试。",
  "Closed-loop failure recovery adds 5.8 points in unseen kitchens":
    "加入闭环纠错，陌生厨房成功率提高 5.8 个百分点",
  "A demonstration with a missed grasp looks like one to delete. We kept the miss and the correction that followed, so the model sees the whole closed loop: act, notice the failure, try again. Adding those recovery trajectories to a rollout-only baseline solved three more of the 52 non-mobile RoboCasa tasks. Adding general trajectories instead solved seven more.":
    "没抓好的演示，看起来该删掉。我们把失手和随后的纠正都保留下来，让模型看到完整的闭环：执行、发现失败、再试一次。在只有交互记录的基线上加入这些纠错轨迹后，RoboCasa 的 52 次非移动操作多成功了 3 次；换成加入通用轨迹，则多成功了 7 次。",
  "Baseline":
    "基线",
  "agent rollouts and QA, 14/52":
    "Agent 交互记录与问答，14/52",
  "With recovery trajectories":
    "加入纠错轨迹",
  "With general trajectories":
    "加入通用轨迹",
  "RoboCasa non-mobile success rate (%), 52 episodes per row. Each type of trajectory is added to the baseline separately.":
    "RoboCasa 非移动操作成功率（%），每组测试 52 次。两类轨迹分别单独加入基线。",
  "Late in training, reasoning gets 30% shorter and success still rises":
    "训练后期，推理缩短 30%，成功率仍在上升",
  "Early in training the model does worse than when it started. Then its reasoning expands to about 3,000 tokens per turn and success recovers. From step 200 to step 541 the reasoning shrinks again, yet the model solves four more of the same 40 LIBERO tasks.":
    "训练初期，模型的表现反而不如起点。随后推理变长，每轮约 3,000 个 token，成功率也随之回升。从第 200 步到第 541 步，推理又变短了，却在同一组 40 项 LIBERO 任务中多完成了 4 项。",
  "Reasoning tokens per turn (mean)":
    "每轮推理的平均 token 数",
  "LIBERO success rate (%)":
    "LIBERO 成功率（%）",
  "Five checkpoints on the same 40 LIBERO tasks with RoboX. The horizontal axis is the training step; 0 is the base model.":
    "五个检查点，使用 RoboX 测试同一组 40 项 LIBERO 任务。横轴为训练步数，0 代表基座模型。",
  "What it does with its turns changes as well. Camera crops grow from 14.3% to 24.1% of tool calls while direct actions fall from 54.9% to 44.8%. By the end of training, RoboRFM looks more and moves less.":
    "每轮在做的事也变了：裁剪放大画面的调用从 14.3% 升到 24.1%，直接执行动作的调用从 54.9% 降到 44.8%。到训练结束时，RoboRFM 看得更多，动得更少。",
  "From four hours to thirty thousand":
    "从不到 4 小时，到 3 万小时",
  "We estimate that roughly 30,000 hours of robot demonstrations already exist. RoboRFM has learned from 3.85 of them.":
    "据我们估算，现有的机器人演示约有 3 万小时，RoboRFM 只用了其中的 3.85 小时。",
  "RoboCasa success rate":
    "RoboCasa 成功率",
  "base model":
    "基座模型",
  "44.2% at 3.85 h":
    "3.85 小时，44.2%",
  "RoboRFM today":
    "现在的 RoboRFM",
  "About 30,000 h":
    "约 3 万小时",
  "already recorded":
    "已有演示",
  "Hours of demonstrations, log scale after 0":
    "演示时长（小时），0 之后为对数刻度",
  "RoboCasa non-mobile tasks (OOD, 52 episodes) as an example. The two filled points are measured; RoboRFM’s gain comes from the full training mixture, including agent rollouts. There are roughly 7,800 times more demonstrations to learn from. The dashed curve illustrates the direction we expect; it is not a measured result or a forecast.":
    "以 RoboCasa 非移动操作（OOD，52 次测试）为例。两个实心点为实测结果；RoboRFM 的提升来自包括 Agent 交互记录在内的全部训练数据。可供学习的演示大约还有 7,800 倍。虚线仅示意我们预期的方向，不是实测结果，也不是预测。",
  "Different people solve the same task differently. After a slip, one demonstrator moves the grasp point and another steadies the object with a second hand. Our next step is to scale A2T across many more demonstrators so the model can learn from that variety.":
    "同一个任务，不同的人会有不同的做法。抓取失手后，有人会换个抓取点，也有人会伸出另一只手托住物体。接下来，我们计划把 A2T 用到更多人的演示上，让模型从多样的做法中学习。",
  "Demonstrations also set a ceiling. We plan to use RoboRFM as the starting point for reinforcement learning, so that it can improve through its own attempts and corrections, and spend long reasoning only on the decisions that need it.":
    "演示本身也有上限。我们计划以 RoboRFM 为起点进行强化学习，让它在反复尝试和纠错中持续进化，只在需要时才展开长推理。",
  "RoboRFM is fine-tuned from Qwen4-35A3. Robot videos are sped up as marked.":
    "RoboRFM 由 Qwen4-35A3 微调而来。机器人视频经过加速，倍速见画面标注。",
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
  "Eight frames from the demonstration, two selected as key frames":
    "演示中的八帧画面，其中两帧被选为关键帧",
  "The gripper holds the blue T above the table. The tip of the red T is circled.":
    "夹爪在桌面上方夹着蓝色 T，红色 T 的左端被圈出。",
  "A crop around the red T, then its left tip matched in the head and wrist views to give one 3D point.":
    "放大红色 T 周围，再在头部和腕部画面中匹配它的左端，得到一个三维点。",
  "The right arm releases the blue T beside the red T.":
    "右臂在红色 T 旁边松开蓝色 T。",
  "Right wrist view of the blue T lying on the table.":
    "右腕相机画面，蓝色 T 平放在桌上。",
  "Simulated kitchen: the arm picks food up from the counter and drops it into a blender":
    "仿真厨房：机械臂从台面抓起食材，放进搅拌机",
  "Simulated kitchen: the robot drives its base to an open fridge and pushes the door shut":
    "仿真厨房：机器人移动到打开的冰箱旁，把门推合",
  "RoboCasa success rate against demonstration hours. Measured: 30.8% for the base model and 44.2% for RoboRFM at 3.85 hours. An illustrative dashed curve continues to the roughly 30,000 hours available":
    "RoboCasa 成功率与演示时长的关系。实测：基座模型 30.8%，3.85 小时的 RoboRFM 为 44.2%。示意虚线延伸至约 3 万小时。",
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
    "复制 BibTeX"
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
