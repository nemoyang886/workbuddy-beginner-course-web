(() => {
  const q = (selector, root = document) => root.querySelector(selector);
  const qa = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  const escapeHtml = (value) => String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

  const actionBar = (teacher, learner, done) => `
    <div class="action-bar reveal" style="--i:4">
      <div><b>老师演示</b><span>${teacher}</span></div>
      <div><b>学员跟做</b><span>${learner}</span></div>
      <div><b>完成标志</b><span>${done}</span></div>
    </div>`;

  const sectionBody = (number, title, desc, output, steps = [], bridge = "") => `
    <div class="section-layout">
      <div class="section-number reveal" style="--i:0">${number}</div>
      <div class="section-copy reveal" style="--i:1">
        <h1>${title}</h1>
        <p>${desc}</p>
        <div class="section-agenda">
          ${steps.map((step,index) => `
            <div class="section-agenda-item reveal" style="--i:${index + 2}">
              <b>${String(index + 1).padStart(2,"0")}</b>
              <strong>${step.title}</strong>
              <span>${step.desc}</span>
            </div>`).join("")}
        </div>
        ${bridge ? `<div class="section-bridge reveal" style="--i:${steps.length + 2}">${bridge}</div>` : ""}
        <div class="section-output">本模块完成：${output}</div>
      </div>
    </div>`;

  const promptBody = ({guide, note, output, label, text}) => `
    <div class="prompt-layout">
      <aside class="prompt-guide reveal" style="--i:0">
        <h2>${guide}</h2>
        <p>${note}</p>
        <div class="output">本页产出：${output}</div>
      </aside>
      <div class="prompt-box reveal" style="--i:1">
        <div class="prompt-head">
          <span>${label}</span>
          <button type="button" class="copy-button" data-copy-button>复制提示词</button>
        </div>
        <pre data-copy-source>${escapeHtml(text)}</pre>
        <div class="prompt-scroll-hint">完整提示词可上下滚动，也可以直接复制</div>
      </div>
    </div>`;

  const slides = [
    {
      type:"cover", module:"开场", color:"#155eef", title:"零基础上手 WorkBuddy 小龙虾",
      body:`
        <img class="cover-image" src="images/cover-workbuddy-image2.webp" alt="WorkBuddy 小龙虾 AI 工作流课程主视觉" fetchpriority="high">
        <div class="cover-content">
          <div class="cover-label reveal" style="--i:0"><span>AI 工作流零基础体验课</span><b>3 小时实操</b></div>
          <h1 class="cover-title reveal" style="--i:1"><span>零基础上手</span><span>WorkBuddy 小龙虾</span></h1>
          <p class="cover-subtitle reveal" style="--i:2"><span>完成安装</span><span>生成个人表达风格说明书</span><span>让 AI 认识你</span><span>跑通 Excel 定联并连接手机</span></p>
        </div>`
    },
    {
      module:"开场", color:"#155eef", kicker:"真实使用结果", title:"这堂课本身，就是我和 Agent 一起完成的成果",
      body:`
        <div class="proof-layout">
          <div class="proof-statement reveal" style="--i:0">
            <span>不是功能演示</span>
            <h2>今天拆开的，是我已经反复使用的方法</h2>
            <p>我负责目标、判断和最终修改；Agent 负责查资料、拆步骤、处理文件和整理版本。两者配合，才形成可以交付的结果。</p>
          </div>
          <div class="proof-metrics">
            <div class="proof-metric reveal" style="--i:1"><b>40</b><span>页线下 HTML 课件</span><small>从课程结构到逐页验收</small></div>
            <div class="proof-metric reveal" style="--i:2"><b>6</b><span>份教学与学员资料</span><small>教案、讲稿、手册和练习</small></div>
            <div class="proof-metric reveal" style="--i:3"><b>27</b><span>章中文使用指南</span><small>把产品操作写成小白教程</small></div>
            <div class="proof-metric active reveal" style="--i:4"><b>1</b><span>套客户定联工作流</span><small>从 Excel 数据到今日行动</small></div>
          </div>
        </div>
        <div class="proof-chain reveal" style="--i:5"><span>真实资料</span><i>→</i><span>Agent 拆解与执行</span><i>→</i><span>人工审核修改</span><i>→</i><strong>沉淀为可复用资产</strong></div>
        <div class="lead-band reveal" style="--i:6">你不需要一开始就会搭系统。今天先亲手完成一次，感受 Agent 怎样把“想法”推进成“文件和行动”。</div>`
    },
    {
      module:"概念扫盲", color:"#155eef", kicker:"3 小时学习路线", title:"从不会用，到完成一套自己的工作流程",
      body:`
        <div class="learning-route">
          <div class="route-stage reveal" style="--i:0"><span>0—25 分钟</span><b>先看见，再听懂</b><p>先看真实成果，再用办公室类比认识大模型、Agent 和 WorkBuddy。</p><em>成果：能用自己的话解释</em></div>
          <div class="route-stage reveal" style="--i:1"><span>25—75 分钟</span><b>装好并做一次</b><p>完成安装、登录、选择工作目录，再下达第一个文件任务。</p><em>成果：5 个课堂文件夹</em></div>
          <div class="route-stage active reveal" style="--i:2"><span>75—130 分钟</span><b>让它认识你</b><p>生成个人表达风格说明书，再补充个人工作画像。</p><em>成果：2 份长期资料</em></div>
          <div class="route-stage reveal" style="--i:3"><span>130—180 分钟</span><b>跑通并带走</b><p>导入模拟 Excel，生成今日定联行动，再把 WorkBuddy 连接到手机。</p><em>成果：行动表 + 手机入口</em></div>
        </div>
        <div class="route-outcomes reveal" style="--i:4">
          <div><b>装得上</b><span>能进入首页</span></div><div><b>像自己</b><span>表达有个人风格</span></div><div><b>认得我</b><span>知道你是谁</span></div><div><b>做成事</b><span>交付可用结果</span></div>
        </div>
        <div class="lead-band reveal" style="--i:5">今天不用学完所有功能，只要沿着这条路线，把五个看得见的成果留在自己的电脑里。</div>`
    },
    {
      module:"概念扫盲", color:"#155eef", kicker:"先找到起点", title:"你现在从哪一步开始，都能跟上",
      body:`
        <div class="start-grid">
          <div class="start-card reveal" style="--i:0"><span>起点 A</span><h2>刚听说 AI</h2><p>还不懂大模型、Token，也很少安装软件。</p><em>今天目标：敢点、敢输入、会检查。</em></div>
          <div class="start-card active reveal" style="--i:1"><span>起点 B</span><h2>用过聊天 AI</h2><p>会提问和复制文字，但还没让 AI 操作文件。</p><em>今天目标：从“问问题”走到“交任务”。</em></div>
          <div class="start-card reveal" style="--i:2"><span>起点 C</span><h2>做过单次任务</h2><p>用 AI 写过内容，但每次结果不够稳定。</p><em>今天目标：固定个人背景和验收标准。</em></div>
          <div class="start-card reveal" style="--i:3"><span>起点 D</span><h2>正在搭工作流</h2><p>已经重复使用提示词，想把做法交给团队。</p><em>今天目标：观察一套可复制的新手流程。</em></div>
        </div>
        <div class="class-rhythm reveal" style="--i:4"><div><b>1</b><span>老师先演示</span></div><i>→</i><div><b>2</b><span>全班一起做</span></div><i>→</i><div><b>3</b><span>验收再翻页</span></div><strong>提示词可直接复制；同一问题超过 2 分钟，先找小郭同学补齐。</strong></div>`
    },
    {
      module:"概念扫盲", color:"#155eef", kicker:"先建立画面", title:"把 WorkBuddy 想成一间 AI 办公室",
      body:`
        <div class="office-analogy reveal" style="--i:0">
          <div class="office-sign"><span>SPACE｜空间</span><b>一间专门做某类工作的办公室</b><p>同一类资料、任务和规则都留在这里，下次回来还能接着做。</p></div>
          <div class="office-grid">
            <div class="analogy-object desk reveal" style="--i:1"><span>WORKBUDDY</span><h2>办公桌</h2><p>把对话、文件、工具和结果放在同一个工作台上。</p></div>
            <div class="analogy-object colleague reveal" style="--i:2"><span>AGENT</span><h2>会执行的同事</h2><p>不只回答，还会读资料、拆步骤、操作文件并交付结果。</p></div>
            <div class="analogy-object brain reveal" style="--i:3"><span>大模型</span><h2>同事的大脑</h2><p>GPT、Claude、Gemini、DeepSeek，像能力特点不同的大脑。</p></div>
            <div class="analogy-object cabinet reveal" style="--i:4"><span>资料与规则</span><h2>办公室里的文件柜</h2><p>个人介绍、表达风格和业务资料，决定它怎样为你工作。</p></div>
          </div>
        </div>
        <div class="concept-flow reveal" style="--i:5"><span>进入专属空间</span><i>→</i><span>Agent 读取背景</span><i>→</i><span>大模型思考</span><i>→</i><span>WorkBuddy 交付文件</span></div>`
    },
    {
      module:"概念扫盲", color:"#155eef", kicker:"再理解三个词", title:"给 AI 交工作，就像给同事递一张任务单",
      body:`
        <div class="briefing-analogy">
          <div class="analogy-term reveal" style="--i:0"><span>上下文</span><h2>同事桌上已经摊开的背景资料</h2><p>你的介绍、样本、文件和前面对话，决定它从什么背景开始理解。</p><em>资料不在桌上，它就不能凭空知道。</em></div>
          <div class="analogy-term active reveal" style="--i:1"><span>提示词</span><h2>写给同事的工作任务单</h2><p>说清要做什么、参考什么、交付什么，以及最后怎样算合格。</p><em>“帮我弄一下”不是一份清晰任务单。</em></div>
          <div class="analogy-term reveal" style="--i:2"><span>Token</span><h2>把文字切成一小片一小片来阅读</h2><p>像同事按小纸条逐段读资料。资料越多，要读的小片段越多。</p><em>Token 表示阅读量，不代表 AI 有多聪明。</em></div>
        </div>
        <div class="analogy-equation reveal" style="--i:3">
          <div><b>背景资料</b><span>90 分钟会议记录</span></div><i>+</i>
          <div><b>任务单</b><span>提取负责人、任务和期限</span></div><i>+</i>
          <div><b>验收标准</b><span>缺失信息标“待确认”</span></div><i>=</i>
          <div class="active"><b>交付物</b><span>《行动清单.md》</span></div>
        </div>
        <div class="lead-band reveal" style="--i:4">新手先记住：把背景放在桌上，把任务写成清单，再告诉同事什么叫“做完”。今天不计算 Token，也不研究参数。</div>`
    },
    {
      module:"概念扫盲", color:"#155eef", kicker:"关键区别", title:"聊天 AI 回答问题，Agent 推进任务",
      body:`
        <div class="compare-grid compact">
          <div class="compare-panel reveal" style="--i:0"><span class="small-label">聊天 AI</span><h2>给你一段回答</h2><p>你问一句，它答一句。复制、命名、保存和安排下一步，通常仍由你完成。</p></div>
          <div class="compare-middle reveal" style="--i:1">从“问问题”<br>到“交工作”</div>
          <div class="compare-panel accent reveal" style="--i:2"><span class="small-label">Agent</span><h2>交付一个结果</h2><p>围绕目标读取资料、安排步骤、操作文件，并把产物交给你验收。</p></div>
        </div>
        <div class="same-task-board reveal" style="--i:3"><div class="same-task-title"><span>同一个任务</span><b>整理一份会议记录</b></div><div class="same-task-result"><span>聊天 AI</span><p>返回一段摘要；你再复制、命名和保存。</p></div><div class="same-task-result active"><span>WorkBuddy Agent</span><p>读取文件 → 提取行动项 → 创建《行动清单.md》→ 右侧预览。</p></div></div>
        <div class="lead-band reveal" style="--i:4">WorkBuddy 是桌面 Agent 工作台。把它当成一位需要你认真交代工作、最后由你负责验收的新人同事。</div>`
    },
    {
      module:"概念扫盲", color:"#155eef", kicker:"听懂即可", title:"Agent 完成工作的五步循环",
      body:`
        <div class="loop-row compact">
          <div class="loop-step reveal" style="--i:0"><b>01</b><strong>听目标</strong><span>知道最后要得到什么。</span></div>
          <div class="loop-step reveal" style="--i:1"><b>02</b><strong>读资料</strong><span>查看你允许它使用的背景。</span></div>
          <div class="loop-step reveal" style="--i:2"><b>03</b><strong>做计划</strong><span>把任务拆成几个步骤。</span></div>
          <div class="loop-step reveal" style="--i:3"><b>04</b><strong>去执行</strong><span>生成内容或操作文件。</span></div>
          <div class="loop-step reveal" style="--i:4"><b>05</b><strong>交结果</strong><span>让你检查、修改和保存。</span></div>
        </div>
        <div class="responsibility-board reveal" style="--i:5"><div class="responsibility-card"><span>你来输入</span><b>目标、资料、边界</b><p>我要什么？参考什么？哪些不能做？</p></div><div class="responsibility-card active"><span>Agent 执行</span><b>拆步骤、用工具、做文件</b><p>过程可以观察，遇到不确定会继续询问。</p></div><div class="responsibility-card"><span>你来验收</span><b>事实、格式、可用性</b><p>不合格就指出具体问题，在同一任务里继续改。</p></div></div>
        <div class="lead-band reveal" style="--i:6">正确的使用方式不是“一句话全自动”，而是你负责方向与判断，Agent 负责过程与产物。</div>`
    },
    {
      type:"section", module:"安装与第一次成功", color:"#0b9bd7", kicker:"模块一",
      title:"先让每个人进入可操作状态",
      body:sectionBody("01","先安装，再谈使用","下载、安装、登录和找到文件，对电脑基础薄弱的学员都是正式学习内容。老师不会把这部分当作“课前自己完成”。","进入 WorkBuddy 首页，并完成第一个安全演练任务",[
        {title:"确认环境",desc:"看清电脑系统、网络和登录方式。"},
        {title:"完成安装",desc:"Mac 或 Windows 都使用默认选项。"},
        {title:"划定工作范围",desc:"选择独立工作目录，避免误动其他文件。"},
        {title:"第一次成功",desc:"发送任务、观察执行并验收产物。"}
      ],"这一段不比速度，只看每个人能否进入同一个操作起点。")
    },
    {
      module:"安装与第一次成功", color:"#0b9bd7", kicker:"下载前检查", title:"开始下载前，只确认四件事",
      body:`
        <div class="check-grid">
          <div class="check-card reveal" style="--i:0"><span class="check-mark">✓</span><div><b>知道自己的电脑系统</b><span>Mac 还是 Windows，不确定就举手。</span></div></div>
          <div class="check-card reveal" style="--i:1"><span class="check-mark">✓</span><div><b>网络可以正常打开网页</b><span>建议准备手机热点作为备用。</span></div></div>
          <div class="check-card reveal" style="--i:2"><span class="check-mark">✓</span><div><b>微信或手机号可以登录</b><span>手机保持在身边，能接收登录确认。</span></div></div>
          <div class="check-card reveal" style="--i:3"><span class="check-mark">✓</span><div><b>公司电脑先确认权限</b><span>遇到安全限制请咨询 IT，不要绕过管控。</span></div></div>
        </div>
        <div class="lead-band reveal" style="--i:4">官方下载入口：codebuddy.cn/work　｜　网站会自动识别常见系统，不要从陌生网盘下载安装包。</div>`
    },
    {
      type:"practice", module:"安装与第一次成功", color:"#0b9bd7", kicker:"Mac 安装", title:"Mac：把 WorkBuddy 拖进“应用程序”",
      body:`
        <div class="image-layout">
          <figure class="shot reveal" style="--i:0"><div class="shot-frame"><img src="images/mac-image-16.2oor8hng.webp" alt="Mac 安装 WorkBuddy"></div><figcaption>看到这个窗口后，把左侧图标拖到右侧 Applications。</figcaption></figure>
          <div class="steps-panel">
            <div class="step-card reveal" style="--i:1"><b>1. 找到下载文件</b><span>浏览器右上角或“下载”文件夹。</span></div>
            <div class="step-card reveal" style="--i:2"><b>2. 双击安装包</b><span>等待出现拖动安装窗口。</span></div>
            <div class="step-card reveal" style="--i:3"><b>3. 拖进应用程序</b><span>完成后从“应用程序”打开 WorkBuddy。</span></div>
          </div>
        </div>${actionBar("慢速演示拖动过程","跟着完成安装","在应用程序里看到 WorkBuddy")}`
    },
    {
      type:"practice", module:"安装与第一次成功", color:"#0b9bd7", kicker:"Windows 安装", title:"Windows：同意协议，按向导完成安装",
      body:`
        <div class="image-layout">
          <figure class="shot reveal" style="--i:0"><div class="shot-frame"><img src="images/win-image-2.nX8V0i5W.webp" alt="Windows 安装 WorkBuddy"></div><figcaption>勾选协议后点击“下一步”，安装位置使用默认即可。</figcaption></figure>
          <div class="steps-panel">
            <div class="step-card reveal" style="--i:1"><b>1. 双击安装文件</b><span>如果弹出确认窗口，选择允许安装。</span></div>
            <div class="step-card reveal" style="--i:2"><b>2. 使用默认设置</b><span>不需要修改路径和高级选项。</span></div>
            <div class="step-card reveal" style="--i:3"><b>3. 点击完成</b><span>桌面或开始菜单中找到 WorkBuddy。</span></div>
          </div>
        </div>${actionBar("按默认选项完成一遍","跟着点击下一步","成功打开 WorkBuddy")}`
    },
    {
      type:"practice", module:"安装与第一次成功", color:"#0b9bd7", kicker:"登录", title:"打开 WorkBuddy，用微信或手机号完成登录",
      body:`
        <div class="image-layout equal">
          <figure class="shot reveal" style="--i:0"><div class="shot-frame"><img src="images/mac-image-20.CSF6dln-.webp" alt="WorkBuddy 登录页面"></div><figcaption>页面跳转到登录入口后，选择微信或手机号完成验证。</figcaption></figure>
          <div class="steps-panel">
            <div class="step-card reveal" style="--i:1"><b>选择登录方式</b><span>可使用微信扫码，也可使用手机号验证。</span></div>
            <div class="step-card reveal" style="--i:2"><b>选择个人登录</b><span>没有企业账号时，不要选择企业登录。</span></div>
            <div class="step-card reveal" style="--i:3"><b>等待进入首页</b><span>看到左侧导航和中间输入框即可。</span></div>
          </div>
        </div>${actionBar("展示扫码与登录选择","完成自己的账号登录","看到 WorkBuddy 首页")}`
    },
    {
      type:"practice", module:"安装与第一次成功", color:"#0b9bd7", kicker:"认识界面", title:"先只认识三块区域",
      body:`
        <div class="image-layout">
          <figure class="shot reveal" style="--i:0"><div class="shot-frame"><img src="images/quickstart-1.DGnw1yR0.webp" alt="WorkBuddy 首页三块区域"></div><figcaption>左侧找任务，中间交代工作，右侧查看产物。</figcaption></figure>
          <div class="steps-panel">
            <div class="step-card reveal" style="--i:1"><b>左侧：导航与任务</b><span>今天只使用“新建任务”和历史任务。</span></div>
            <div class="step-card reveal" style="--i:2"><b>中间：任务输入区</b><span>在这里复制提示词、补充要求和继续修改。</span></div>
            <div class="step-card reveal" style="--i:3"><b>右侧：任务产物区</b><span>查看生成的文件、内容和执行结果。</span></div>
          </div>
        </div>`
    },
    {
      type:"practice", module:"安装与第一次成功", color:"#0b9bd7", kicker:"任务前设置", title:"第一次任务：先选择独立工作目录",
      body:`
        <div class="image-layout">
          <figure class="shot reveal" style="--i:0"><div class="shot-frame"><img src="images/guide-workspace-select.webp" alt="在 WorkBuddy 中选择独立工作目录"></div><figcaption>点击“新建任务”后，先选择或新建“我的 AI 工作助理”目录。</figcaption></figure>
          <div class="steps-panel">
            <div class="step-card reveal" style="--i:1"><b>1. 选择工作目录</b><span>在桌面新建“我的 AI 工作助理”，只让本次任务在这里工作。</span></div>
            <div class="step-card reveal" style="--i:2"><b>2. 模式选“做一做”</b><span>需要创建文件时使用 Craft／做一做；模型保持 Auto 即可。</span></div>
            <div class="step-card reveal" style="--i:3"><b>3. 权限保持默认</b><span>第一次练习不开放“完全访问”，也不操作当前目录以外的文件。</span></div>
          </div>
        </div>${actionBar("演示选择工作目录","建立并选中课堂目录","工作目录入口显示正确名称")}`
    },
    {
      type:"prompt", module:"安装与第一次成功", color:"#0b9bd7", kicker:"第一次成功", title:"第一个小任务：建立课堂文件夹",
      body:promptBody({
        guide:"先做一件很小的事", note:"确认当前工作目录是“我的 AI 工作助理”，再发送任务。", output:"5 个课堂子文件夹", label:"课堂标准提示词 01",
        text:`请只在当前工作目录内建立以下 5 个子文件夹：

01_安装资料
02_个人表达说明书
03_个人工作画像
04_长期联系案例
05_课后练习

不要修改、移动或删除当前工作目录以外的任何文件。

完成后请列出创建结果，并确认一共创建了 5 个子文件夹。`
      }) + actionBar("发送后观察执行过程","查看右侧产物并打开目录","当前目录出现 5 个子文件夹")
    },
    {
      module:"安装与第一次成功", color:"#0b9bd7", kicker:"停一下", title:"四项全部通过，再进入下一步",
      body:`
        <div class="check-grid">
          <div class="check-card reveal" style="--i:0"><span class="check-mark">✓</span><div><b>工作目录已经选对</b><span>当前目录是“我的 AI 工作助理”。</span></div></div>
          <div class="check-card reveal" style="--i:1"><span class="check-mark">✓</span><div><b>模式与模型正确</b><span>使用“做一做／Craft”，模型保持 Auto。</span></div></div>
          <div class="check-card reveal" style="--i:2"><span class="check-mark">✓</span><div><b>任务成功执行</b><span>看到执行过程，没有操作目录外文件。</span></div></div>
          <div class="check-card reveal" style="--i:3"><span class="check-mark">✓</span><div><b>产物已经验收</b><span>右侧能看到结果，目录里正好有 5 个子文件夹。</span></div></div>
        </div>
        <div class="lead-band reveal" style="--i:4">没有完成也不用着急：先使用老师提供的预制文件继续，小郭同学课后再单独排查。</div>`
    },
    {
      type:"section", module:"个人表达", color:"#f59e0b", kicker:"模块二",
      title:"先让 AI 学会像你说话",
      body:sectionBody("02","生成《个人表达风格说明书》","AI 写得不像你，通常不是模型不够好，而是它没有见过你的真实表达。我们先把你的语言习惯变成一份长期可复用的工作底稿。","一份可保存、可继续修改的个人表达说明书",[
        {title:"提供真实样本",desc:"自我介绍、3 条表达和明确偏好。"},
        {title:"提炼表达规则",desc:"识别语气、结构、常用表达和禁区。"},
        {title:"核对是否像你",desc:"删掉套话，纠正 AI 猜错的信息。"},
        {title:"保存并复用",desc:"以后写内容、做沟通都先读取它。"}
      ],"它不是一篇漂亮的自我介绍，而是 AI 以后替你表达时必须遵守的说明书。")
    },
    {
      module:"个人表达", color:"#f59e0b", kicker:"为什么先做风格书", title:"AI 不认识你，就只能写成“平均答案”",
      body:`
        <div class="compare-grid">
          <div class="compare-panel reveal" style="--i:0"><span class="small-label">没有个人资料</span><h2>像模板</h2><p>语言正确，但语气、节奏和观点都不像你本人。</p></div>
          <div class="compare-middle reveal" style="--i:1">加入你的<br>真实样本</div>
          <div class="compare-panel accent reveal" style="--i:2"><span class="small-label">有风格说明书</span><h2>更像你</h2><p>AI 知道你是谁、面对谁、喜欢怎么说，以及哪些表达不要出现。</p></div>
        </div>
        <div class="lead-band reveal" style="--i:3">《个人表达风格说明书》不是一次作业，而是以后所有内容和沟通任务的共同底稿。</div>`
    },
    {
      module:"个人表达", color:"#f59e0b", kicker:"准备资料", title:"准备三类样本，不需要很多",
      body:`
        <div class="sample-grid">
          <div class="sample-card reveal" style="--i:0"><h2>一段自我介绍</h2><p>你是谁、做什么、主要面对什么人。没有现成文字，可以直接口述。</p></div>
          <div class="sample-card reveal" style="--i:1"><h2>3 条真实表达</h2><p>朋友圈、微信消息、工作文字或你喜欢的一段内容。</p></div>
          <div class="sample-card reveal" style="--i:2"><h2>一份表达偏好</h2><p>希望给人什么感觉，以及明确不喜欢哪些词和语气。</p></div>
        </div>
        <div class="lead-band reveal" style="--i:3">没有样本也能继续：先回答课堂问卷，课后再逐步补充真实表达。</div>`
    },
    {
      type:"prompt", module:"个人表达", color:"#f59e0b", kicker:"课堂标准提示词", title:"复制提示词，生成《个人表达风格说明书》",
      body:promptBody({
        guide:"把括号内容换成自己", note:"优先粘贴真实表达；没有样本就写“暂无”，让 WorkBuddy 逐步提问。", output:"个人表达风格说明书.md", label:"课堂标准提示词 02",
        text:`我第一次使用 WorkBuddy。请根据我提供的信息和真实样本，帮我生成《个人表达风格说明书》。

我的职业或身份：【填写】
我平时主要面对或服务的人：【填写】
我希望给别人留下的印象：【填写】
我喜欢的表达方式：【填写】
我不喜欢出现的词、语气或写法：【填写】
我经常需要写的内容：【填写】

我的真实表达样本：
样本 1：【粘贴一段自己写过的话，暂无可写“暂无”】
样本 2：【填写】
样本 3：【填写】

请遵守三条规则：
1. 只根据我提供的信息和样本判断，不替我编造经历
2. 每条风格判断标注依据：来自我的填写、来自真实样本，或“待确认”
3. 信息不足时一次只问一个简单问题，最多问 5 个

最后请输出：
1. 我的身份与对象
2. 我的语言特点
3. 我常用的内容结构
4. 我希望给人的感受
5. 我应该避免的表达
6. 后续 AI 写作要遵守的 6 条规则
7. 一份 100 字以内的“我的表达风格摘要”

请用清楚、自然、容易修改的中文输出。不能确定的内容统一标注“待确认”。`
      }) + actionBar("填写一份示例并发送","替换括号内容后发送","出现 7 个完整部分")
    },
    {
      module:"个人表达", color:"#f59e0b", kicker:"检查结果", title:"风格说明书先检查四件事",
      body:`
        <div class="review-list">
          <div class="review-item reveal" style="--i:0"><b>身份写对了吗？</b><p>职业、角色和主要服务对象没有被 AI 猜错。</p></div>
          <div class="review-item reveal" style="--i:1"><b>语气像你吗？</b><p>读起来像你平时会说的话，而不是培训模板。</p></div>
          <div class="review-item reveal" style="--i:2"><b>禁区写清楚了吗？</b><p>不喜欢的词、夸张表达和营销语气已经列出。</p></div>
          <div class="review-item reveal" style="--i:3"><b>规则能执行吗？</b><p>每条规则具体、简单，下一次任务能够直接使用。</p></div>
        </div>
        <div class="lead-band reveal" style="--i:4">不满意时只补一句：“第几条不准确，请根据我的补充重新修改。”不用重新开任务。</div>`
    },
    {
      module:"个人表达", color:"#f59e0b", kicker:"保存成果", title:"保存说明书，后续任务都先读它",
      body:`
        <div class="save-layout">
          <div class="save-panel reveal" style="--i:0"><h2>保存到哪里</h2><ol><li>打开“我的 AI 工作助理”</li><li>进入“02_个人表达说明书”</li><li>文件命名：个人表达风格说明书.md</li></ol></div>
          <div class="save-panel reveal" style="--i:1"><h2>以后怎么使用</h2><ol><li>开始写作或沟通任务</li><li>先让 WorkBuddy 读取说明书</li><li>生成后再对照说明书检查</li></ol></div>
        </div>
        <div class="use-strip">
          <div class="use-item reveal" style="--i:2"><b>写朋友圈前</b><span>先读取说明书，再确定主题和表达角度。</span></div>
          <div class="use-item reveal" style="--i:3"><b>联系他人前</b><span>让开场、提问和收尾保持你平时的语气。</span></div>
          <div class="use-item reveal" style="--i:4"><b>修改内容时</b><span>指出哪条规则不准确，只改局部，不必推倒重来。</span></div>
        </div>
        <div class="lead-band reveal" style="--i:5">完成后在群里回复：风格书完成。以后任何需要“像你说话”的任务，都先引用这份文件。</div>`
    },
    {
      type:"section", module:"认识你", color:"#0c8a70", kicker:"模块三",
      title:"再让 AI 知道你是谁",
      body:sectionBody("03","让 WorkBuddy 认识我","表达风格解决“怎么说”，个人工作画像解决“我是谁、面对谁、经常做什么，以及 AI 应该怎样协助我”。","一份准确的《我的个人工作画像》",[
        {title:"说清身份",desc:"职业、角色和当前所处阶段。"},
        {title:"说清对象",desc:"你主要面对客户、同事、学员或家人。"},
        {title:"说清高频任务",desc:"找出每天或每周反复出现的工作。"},
        {title:"说清协作边界",desc:"信息不足先问，事实不清不编造。"}
      ],"风格说明书让 AI 像你说话；个人工作画像让 AI 知道为什么做、应该先帮你做什么。")
    },
    {
      module:"认识你", color:"#0c8a70", kicker:"先写五句话", title:"不用写简历，只回答五个问题",
      body:`
        <div class="worksheet">
          <div class="worksheet-row reveal" style="--i:0"><b>1. 我是谁</b><span>我的职业、身份或当前角色</span></div>
          <div class="worksheet-row reveal" style="--i:1"><b>2. 我主要面对谁</b><span>客户、同事、学员、家人或自己</span></div>
          <div class="worksheet-row reveal" style="--i:2"><b>3. 我最常做什么</b><span>每天或每周重复出现的工作</span></div>
          <div class="worksheet-row reveal" style="--i:3"><b>4. 我最想解决什么</b><span>现在最耗时间或最容易拖延的事情</span></div>
          <div class="worksheet-row wide reveal" style="--i:4"><b>5. AI 帮我时要遵守什么</b><span>事实边界、语气、格式，以及信息不足时先问我</span></div>
        </div>`
    },
    {
      type:"prompt", module:"认识你", color:"#0c8a70", kicker:"课堂标准提示词", title:"让 WorkBuddy 生成《我的个人工作画像》",
      body:promptBody({
        guide:"先读取风格说明书", note:"这一步不是重新介绍表达风格，而是补充你的工作、对象和需求。", output:"我的个人工作画像.md", label:"课堂标准提示词 03",
        text:`请先读取我刚才保存的《个人表达风格说明书》，再根据下面 5 句话认识我：

1. 我是谁：【填写】
2. 我主要面对或服务谁：【填写】
3. 我每天或每周最常做的事情：【填写】
4. 我现在最想让 AI 帮我解决的问题：【填写】
5. AI 帮我工作时必须遵守的边界：【填写】

请生成《我的个人工作画像》，包括：
1. 我明确提供的事实
2. 你基于事实做出的推断
3. 仍需要我确认的问题
4. 我的高频工作和主要对象
5. 我目前最需要 AI 帮助的三件事
6. 适合先从哪些简单任务开始
7. 每次交付前应该检查什么

必须把“事实、推断、待确认”分开，不要把推断写成事实。不要夸大我的能力，也不要补写不存在的经历。最后用 80 字总结：你接下来应该怎样协助我。`
      }) + actionBar("演示如何引用风格书","填写 5 句话并发送","事实、推断、待确认清楚分开")
    },
    {
      module:"认识你", color:"#0c8a70", kicker:"核对并保存", title:"确认 AI 真的认识你，而不是礼貌地夸你",
      body:`
        <div class="review-list">
          <div class="review-item reveal" style="--i:0"><b>事实准确</b><p>职业、对象和工作内容都来自你的真实回答。</p></div>
          <div class="review-item reveal" style="--i:1"><b>没有过度包装</b><p>删除“行业专家、资深导师”等未经确认的描述。</p></div>
          <div class="review-item reveal" style="--i:2"><b>建议足够简单</b><p>最先做的任务应该是你今天就能完成的小事。</p></div>
          <div class="review-item reveal" style="--i:3"><b>边界清楚</b><p>不知道时先问，不编造数据，不替你做最终判断。</p></div>
        </div>
        <div class="lead-band reveal" style="--i:4">保存到“03_个人工作画像／我的个人工作画像.md”，然后在群里回复：AI 已认识我。</div>`
    },
    {
      module:"认识你", color:"#0c8a70", kicker:"休息与补齐", title:"休息 10 分钟，助教完成掉队补齐",
      body:`
        <div class="rule-grid">
          <div class="rule-main reveal" style="--i:0"><strong>现在不增加新知识。</strong><p>已经完成的学员保存文件、喝水休息；还没有完成的学员优先补齐风格说明书和个人画像。</p></div>
          <div class="rule-list">
            <div class="rule-item reveal" style="--i:1"><b>A</b><span>安装问题：由小郭同学集中处理。</span></div>
            <div class="rule-item reveal" style="--i:2"><b>B</b><span>不会填写：使用课堂简化问卷。</span></div>
            <div class="rule-item reveal" style="--i:3"><b>C</b><span>生成失败：直接使用老师预制示例继续。</span></div>
            <div class="rule-item reveal" style="--i:4"><b>D</b><span>已经完成：检查文件是否保存到正确文件夹。</span></div>
          </div>
        </div>`
    },
    {
      type:"section", module:"第一个流程", color:"#155eef", kicker:"模块四",
      title:"从一张客户表，到今天的定联行动",
      body:sectionBody("04","只跑通一个 Excel 定联流程","保险行业把有节奏地联系和服务客户叫“定联”。普通学员可以把它理解为：从一张长期联系人表里，找出今天最值得恢复联系的人。","一份《今日定联行动表.xlsx》",[
        {title:"看懂数据",desc:"先认识联系时间、关系状态、线索和边界。"},
        {title:"导入文件",desc:"把模拟 Excel 放进统一课堂目录。"},
        {title:"选出 3 人",desc:"综合判断，不只按天数机械排序。"},
        {title:"生成行动",desc:"给出理由、开场、下一步和下次日期。"}
      ],"老师先演示，全班使用同一份 12 条模拟数据跟做；原始 Excel 全程保留不改。")
    },
    {
      module:"第一个流程", color:"#155eef", kicker:"先看懂数据", title:"打开模拟客户表，只认识七个关键字段",
      body:`
        <div class="sheet-stage reveal" style="--i:0">
          <div class="sheet-toolbar"><span>04_课堂模拟客户定联表.xlsx</span><b>模拟客户表｜12 条课堂数据</b><em>仅供教学</em></div>
          <div class="sheet-table">
            <div class="sheet-row sheet-head"><span>客户编号</span><span>模拟称呼</span><span>最近联系</span><span>天数</span><span>关系状态</span><span>可联系线索</span><span>基础优先级</span></div>
            <div class="sheet-row hot"><span>M001</span><span>陈女士（模拟）</span><span>2026-05-02</span><span>75</span><span>基础熟悉</span><span>女儿准备暑期研学</span><span>A｜本周优先</span></div>
            <div class="sheet-row hot"><span>M006</span><span>刘先生（模拟）</span><span>2026-03-01</span><span>137</span><span>曾深度沟通</span><span>近期情况不明</span><span>A｜本周优先</span></div>
            <div class="sheet-row"><span>M009</span><span>吴女士（模拟）</span><span>2026-05-25</span><span>52</span><span>基础熟悉</span><span>孩子近期入园</span><span>B｜本周联系</span></div>
            <div class="sheet-row hot"><span>M010</span><span>郑先生（模拟）</span><span>2026-02-15</span><span>151</span><span>较久未联系</span><span>可能更换居住城市</span><span>A｜本周优先</span></div>
          </div>
        </div>
        <div class="sheet-summary reveal" style="--i:1"><div><b>时间</b><span>多久没有联系</span></div><div><b>关系</b><span>熟悉度与上次进展</span></div><div><b>线索</b><span>有无自然切入口</span></div><div><b>边界</b><span>哪些话题不要碰</span></div></div>
        <div class="lead-band reveal" style="--i:2">“基础优先级”只是第一轮提示，不是最终答案。真正的判断要同时看时间、关系、线索、边界和人工备注。</div>`
    },
    {
      type:"practice", module:"第一个流程", color:"#155eef", kicker:"导入模拟 Excel", title:"把表格放进课堂目录，再让 WorkBuddy 先核对",
      body:`
        <div class="file-import-layout">
          <div class="file-drop reveal" style="--i:0"><span>课堂文件</span><b>04_课堂模拟客户定联表.xlsx</b><i>↓</i><strong>我的 AI 工作助理<br>／04_长期联系案例</strong><em>保留原文件，不要改名</em></div>
          <div class="import-steps">
            <div class="step-card reveal" style="--i:1"><b>1. 放入文件夹</b><span>把老师发的 Excel 放进“04_长期联系案例”。</span></div>
            <div class="step-card reveal" style="--i:2"><b>2. 新建一个任务</b><span>在同一个课堂工作目录里选择“做一做”。</span></div>
            <div class="step-card reveal" style="--i:3"><b>3. 先核对再分析</b><span>确认 4 张工作表、12 条记录和字段名称。</span></div>
            <div class="step-card reveal" style="--i:4"><b>4. 原表只读</b><span>所有分析另存为新文件，原始 Excel 不修改。</span></div>
          </div>
        </div>
        ${actionBar("投屏演示文件移动和任务入口","把 Excel 放入统一目录并找到它","WorkBuddy 能读到 4 张表和 12 条记录")}`
    },
    {
      type:"prompt", module:"第一个流程", color:"#155eef", kicker:"课堂标准提示词", title:"让 WorkBuddy 从 12 条数据里选出今天的 3 个行动",
      body:promptBody({
        guide:"同一份表，全班一起跑", note:"先核对、再选择、最后另存。排序可以不同，但每个理由都必须回到表中事实。", output:"今日定联行动表.xlsx", label:"Excel 定联提示词 04",
        text:`请先读取《个人表达风格说明书》和《我的个人工作画像》，再读取“04_长期联系案例/04_课堂模拟客户定联表.xlsx”。

先核对：
- 文件包含“课堂说明、模拟客户表、课堂输出模板、检查”4张表
- “模拟客户表”共12条记录
- 以“课堂说明”里的课堂基准日期为准
- 原始Excel只读，不修改、不覆盖

任务：
综合最近联系天数、关系状态、可联系线索、联系边界和人工备注，选出今天最值得优先联系的3位对象。“基础优先级”只作参考，不能只按天数排序。

每位对象输出：
1. 客户编号和模拟称呼
2. 选择原因，必须引用表中事实
3. 本次联系的一个小目标
4. 建议渠道
5. 一条80字以内的自然开场
6. 可能回应和下一步
7. 建议下次联系日期

验收标准：
- 不新增表格中没有的事实
- 不制造焦虑，不直接推产品
- 每条开场只包含一个联系目标
- 结果恰好3条，并说明为什么现在联系

请另存为“04_长期联系案例/今日定联行动表.xlsx”，不要修改原始Excel。`
      }) + actionBar("复制并发送整段提示词","观察它先核对、再分析、最后创建文件","右侧出现恰好 3 条定联行动")
    },
    {
      module:"第一个流程", color:"#155eef", kicker:"直观反馈", title:"12 条数据，最后只看 3 个可执行结果",
      body:`
        <div class="data-to-action">
          <div class="data-stack reveal" style="--i:0"><span>输入</span><b>12 条模拟客户数据</b><div>${Array.from({length:12},(_,i)=>`<i style="--row:${i}"></i>`).join("")}</div><p>字段很多，不要求你逐行手工筛选。</p></div>
          <div class="transform-arrow reveal" style="--i:1"><span>综合判断</span><b>→</b><em>时间 + 关系 + 线索 + 边界</em></div>
          <div class="action-cards">
            <div class="action-card reveal" style="--i:2"><span>参考 01</span><b>M010｜郑先生（模拟）</b><p>151 天未联系；先确认近况与联系是否方便。</p><em>小目标：恢复沟通入口</em></div>
            <div class="action-card reveal" style="--i:3"><span>参考 02</span><b>M006｜刘先生（模拟）</b><p>137 天未联系；曾深度沟通，但近期信息不足。</p><em>小目标：了解最近变化</em></div>
            <div class="action-card reveal" style="--i:4"><span>参考 03</span><b>M003｜林女士（模拟）</b><p>97 天未联系；只见过一次，必须避免假装熟悉。</p><em>小目标：自然重启关系</em></div>
          </div>
        </div>
        <div class="lead-band reveal" style="--i:5">这是参考结果，不要求每台电脑逐字一致；真正要一致的是：只选 3 人、理由有事实、开场能发送、下一步能执行。</div>`
    },
    {
      module:"第一个流程", color:"#155eef", kicker:"验收与保存", title:"排序可以不同，但理由必须可解释",
      body:`
        <div class="save-layout excel-review">
          <div class="save-panel reveal" style="--i:0"><h2>先检查原始文件</h2><ol><li>原始 Excel 仍然存在</li><li>4 张工作表没有被覆盖</li><li>12 条模拟数据保持不变</li><li>新结果另存为独立文件</li></ol></div>
          <div class="save-panel reveal" style="--i:1"><h2>再检查行动表</h2><ol><li>恰好选择 3 位对象</li><li>每条理由都能在原表找到</li><li>开场不超过 80 字且像自己</li><li>每位都有下一步和日期</li></ol></div>
        </div>
        <div class="use-strip compact">
          <div class="use-item reveal" style="--i:2"><b>AI 负责初筛</b><span>帮你从多条记录里找到值得先看的对象。</span></div>
          <div class="use-item reveal" style="--i:3"><b>你负责判断</b><span>确认是否合适，删掉不真实或不自然的表达。</span></div>
          <div class="use-item reveal" style="--i:4"><b>结果继续积累</b><span>发送后记录真实反馈，下次继续使用。</span></div>
        </div>
        <div class="lead-band reveal" style="--i:5">完成后在群里回复：定联表跑通。真正的工作流不是“一键群发”，而是让 AI 帮你准备，让你更认真地完成每一次联系。</div>`
    },
    {
      type:"practice", module:"手机连接", color:"#0b9bd7", kicker:"最后一个现场动作", title:"把 WorkBuddy 连接到手机",
      body:`
        <div class="mobile-connect-grid">
          <figure class="mobile-shot reveal" style="--i:0"><div><img src="images/mobile-assistant-settings.webp" alt="WorkBuddy 助理设置入口"></div><figcaption><b>1. 打开助理设置</b><span>桌面左侧“助理”旁点击设置。</span></figcaption></figure>
          <figure class="mobile-shot reveal" style="--i:1"><div><img src="images/mobile-assistant-qr.webp" alt="微信助理二维码"></div><figcaption><b>2. 生成二维码</b><span>进入“微信助理集成”，点击配置。</span></figcaption></figure>
          <figure class="mobile-shot reveal" style="--i:2"><div><img src="images/mobile-assistant-bound.webp" alt="微信助理已连接"></div><figcaption><b>3. 微信扫码绑定</b><span>卡片显示“已连接／已绑定”才算完成。</span></figcaption></figure>
        </div>
        ${actionBar("投屏完成一次扫码绑定","拿出手机扫码并等待连接状态","桌面端显示已连接或已绑定")}
        <div class="lead-band reveal" style="--i:5">二维码可能过期，过期后重新生成即可。绑定的是你自己的 WorkBuddy，不要拍摄或转发别人的二维码。</div>`
    },
    {
      type:"practice", module:"手机连接", color:"#0b9bd7", kicker:"只读测试", title:"手机端先做一次不会改文件的安全测试",
      body:`
        <div class="mobile-test-layout">
          <figure class="mini-program-shot reveal" style="--i:0"><div><img src="images/mobile-mini-program.webp" alt="WorkBuddy 手机小程序界面"></div><figcaption>手机端可以在电脑不在手边时继续发起任务。</figcaption></figure>
          <div class="mobile-test-copy">
            <div class="mode-compare reveal" style="--i:1"><div><b>本机模式</b><span>电脑需要在线，可读取已经授权的本地文件。</span></div><div><b>云端模式</b><span>电脑可以不在线，但不能直接读取电脑里的本地文件。</span></div></div>
            <div class="readonly-prompt reveal" style="--i:2"><span>手机测试任务</span><p>请确认当前连接的是哪台电脑，并只读列出“我的 AI 工作助理”目录下的文件名。不要移动、修改、删除或发送任何文件。</p></div>
            <div class="mobile-check reveal" style="--i:3"><b>完成标志</b><span>手机收到文件名列表；电脑里的原文件没有变化。</span></div>
          </div>
        </div>
        <div class="lead-band reveal" style="--i:4">第一次连接只做“查看和确认”。等你理解本机与云端的区别后，再逐步尝试远程执行任务。</div>`
    },
    {
      module:"收束", color:"#f59e0b", kicker:"现场验收", title:"今天每个人都应该带走五个看得见的成果",
      body:`
        <div class="outcome-grid five-results">
          <div class="result-card reveal" style="--i:0"><span class="card-number">01</span><h2>课堂文件夹</h2><p>我的 AI 工作助理／5 个统一子文件夹。</p></div>
          <div class="result-card reveal" style="--i:1"><span class="card-number">02</span><h2>风格说明书</h2><p>个人表达风格说明书.md</p></div>
          <div class="result-card reveal" style="--i:2"><span class="card-number">03</span><h2>个人工作画像</h2><p>我的个人工作画像.md</p></div>
          <div class="result-card reveal" style="--i:3"><span class="card-number">04</span><h2>定联行动表</h2><p>今日定联行动表.xlsx／恰好 3 条行动。</p></div>
          <div class="result-card reveal" style="--i:4"><span class="card-number">05</span><h2>手机入口</h2><p>微信已绑定，并完成一次只读测试。</p></div>
        </div>
        <div class="lead-band reveal" style="--i:5">不需要记住所有按钮。只要这些成果还在，你回家以后就能从今天完成的位置继续。</div>`
    },
    {
      module:"收束", color:"#f59e0b", kicker:"课后查阅", title:"不会的功能，不需要靠记忆硬撑",
      body:`
        <div class="outcome-grid guide-grid">
          <a class="result-card guide-card reveal" style="--i:0" href="https://nemoyang886.github.io/WorkBuddyGuide-Leo/bluebook/%E7%AC%AC%E4%B8%80%E7%AF%87%20%E4%BD%BF%E7%94%A8%E6%89%8B%E5%86%8C%EF%BC%9A%E5%85%88%E6%8A%8A%20WorkBuddy%20%E7%94%A8%E8%B5%B7%E6%9D%A5/%E7%AC%AC%202%20%E7%AB%A0%20WorkBuddy%E7%9A%84%E4%B8%8B%E8%BD%BD%E3%80%81%E5%AE%89%E8%A3%85%E3%80%81%E7%99%BB%E5%BD%95%E4%B8%8E%E6%9B%B4%E6%96%B0/" target="_blank" rel="noreferrer"><span class="card-number">第 2 章</span><h2>安装与登录</h2><p>找不到安装包、登录失败或公司电脑受限时，从这里排查。</p></a>
          <a class="result-card guide-card reveal" style="--i:1" href="https://nemoyang886.github.io/WorkBuddyGuide-Leo/bluebook/%E7%AC%AC%E4%B8%80%E7%AF%87%20%E4%BD%BF%E7%94%A8%E6%89%8B%E5%86%8C%EF%BC%9A%E5%85%88%E6%8A%8A%20WorkBuddy%20%E7%94%A8%E8%B5%B7%E6%9D%A5/%E7%AC%AC%203%20%E7%AB%A0%20WorkBuddy%20%E7%9A%84%E4%B8%BB%E7%95%8C%E9%9D%A2%E3%80%81%E4%BB%BB%E5%8A%A1%E4%B8%8E%E5%B7%A5%E4%BD%9C%E5%8C%BA/" target="_blank" rel="noreferrer"><span class="card-number">第 3 章</span><h2>界面与模式</h2><p>复习工作目录、问一问／想一想／做一做和权限边界。</p></a>
          <a class="result-card guide-card reveal" style="--i:2" href="https://nemoyang886.github.io/WorkBuddyGuide-Leo/bluebook/%E7%AC%AC%E4%B8%80%E7%AF%87%20%E4%BD%BF%E7%94%A8%E6%89%8B%E5%86%8C%EF%BC%9A%E5%85%88%E6%8A%8A%20WorkBuddy%20%E7%94%A8%E8%B5%B7%E6%9D%A5/%E7%AC%AC%204%20%E7%AB%A0%20%E5%BF%AB%E9%80%9F%E5%AE%8C%E6%88%90%E7%AC%AC%E4%B8%80%E4%B8%AA%20WorkBuddy%20%E4%BB%BB%E5%8A%A1/" target="_blank" rel="noreferrer"><span class="card-number">第 4 章</span><h2>第一个任务</h2><p>按“选择目录—发送任务—观察执行—验收结果”重新走一遍。</p></a>
          <a class="result-card guide-card reveal" style="--i:3" href="https://nemoyang886.github.io/WorkBuddyGuide-Leo/leo/#step-4" target="_blank" rel="noreferrer"><span class="card-number">进阶阅读</span><h2>Skill 与自动化</h2><p>先手动稳定完成 2—3 次，再学习如何把重复方法固化。</p></a>
        </div>
        <div class="lead-band guide-link reveal" style="--i:4"><span>Leo 的 WorkBuddy 使用说明书</span><a href="https://nemoyang886.github.io/WorkBuddyGuide-Leo/leo/" target="_blank" rel="noreferrer">课后打开教程 →</a></div>`
    },
    {
      module:"收束", color:"#f59e0b", kicker:"课后陪跑", title:"课后 7 天，每天只做一个小动作",
      body:`
        <div class="day-grid">
          <div class="day-card reveal" style="--i:0"><b>DAY 1</b><strong>重新打开</strong><span>找到课堂任务和文件夹。</span></div>
          <div class="day-card reveal" style="--i:1"><b>DAY 2</b><strong>补一条样本</strong><span>加入一条真实表达。</span></div>
          <div class="day-card reveal" style="--i:2"><b>DAY 3</b><strong>更新风格书</strong><span>修改一条不准确规则。</span></div>
          <div class="day-card reveal" style="--i:3"><b>DAY 4</b><strong>再跑定联表</strong><span>重新生成 3 条今日行动。</span></div>
          <div class="day-card reveal" style="--i:4"><b>DAY 5</b><strong>手机查看</strong><span>用只读任务找到课堂文件。</span></div>
          <div class="day-card reveal" style="--i:5"><b>DAY 6</b><strong>继续修改</strong><span>根据结果补充一个要求。</span></div>
          <div class="day-card reveal" style="--i:6"><b>DAY 7</b><strong>提交成果</strong><span>截图并写一句复盘。</span></div>
        </div>
        <div class="after-class-grid">
          <div class="after-class-card reveal" style="--i:7"><b>最低完成线</b><span>至少完成 DAY 1、DAY 3、DAY 4：能重新打开、能更新风格书、能再跑一次定联表。</span></div>
          <div class="after-class-card reveal" style="--i:8"><b>遇到问题怎么问</b><span>发一张截图，加一句“我做到哪一步、现在卡在哪里”，小郭同学可以更快定位。</span></div>
          <div class="after-class-card reveal" style="--i:9"><b>最终目标</b><span>七天后不依赖课堂，也能自己找到项目、补充资料、继续修改结果。</span></div>
        </div>`
    },
    {
      type:"closing", module:"收束", color:"#f59e0b", kicker:"结课",
      title:"先做成一件事，再逐步建立 AI 工作流",
      body:`
        <div class="closing-layout">
          <div class="reveal" style="--i:0"><h1>你已经完成<br>第一套 AI 工作流程</h1><p>真正的入门，不是记住多少功能，而是回家以后还能打开、找到、修改并继续使用。</p></div>
          <div class="closing-steps">
            <div class="closing-step reveal" style="--i:1">装得上：WorkBuddy 已经可以正常使用</div>
            <div class="closing-step reveal" style="--i:2">像自己：AI 已读取你的表达风格</div>
            <div class="closing-step reveal" style="--i:3">认得我：个人工作画像已经保存</div>
            <div class="closing-step reveal" style="--i:4">做成一件事：Excel 定联流程已经跑通</div>
            <div class="closing-step reveal" style="--i:5">带走入口：手机已经连接并完成只读测试</div>
          </div>
        </div>`
    }
  ];

  const deck = q("#deck");
  const dots = q("#dots");
  const thumbGrid = q("#thumbGrid");
  const total = slides.length;
  let current = 0;

  function renderSlide(slide, index){
    const page = String(index + 1).padStart(2,"0");
    if(slide.type === "cover"){
      return `<section class="slide cover-slide is-immersive" data-page="${index + 1}" style="--stage:${slide.color}"><div class="slide-inner">${slide.body}</div></section>`;
    }
    const classes = ["slide",`composition-${["offset","split","wide"][index % 3]}`];
    if(slide.type === "section") classes.push("section-slide","dark");
    if(slide.type === "closing") classes.push("section-slide","dark","closing-slide");
    if(slide.type === "prompt") classes.push("prompt-slide");
    if(slide.type === "practice") classes.push("practice-slide");
    const title = slide.type === "section" || slide.type === "closing" ? "" : `<h1 class="slide-title reveal" style="--i:0">${slide.title}</h1>`;
    return `
      <section class="${classes.join(" ")}" data-page="${index + 1}" style="--stage:${slide.color}">
        <div class="slide-inner">
          <div class="slide-head"><span class="slide-kicker">${slide.kicker || slide.module}</span><span class="slide-page">${page}<i>/</i>${String(total).padStart(2,"0")}</span></div>
          ${title}
          <div class="slide-body">${slide.body}</div>
        </div>
      </section>`;
  }

  deck.innerHTML = slides.map(renderSlide).join("");
  slides.forEach((slide,index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.setAttribute("aria-label",`跳到第 ${index + 1} 页`);
    dot.addEventListener("click",() => go(index));
    dots.appendChild(dot);

    const thumb = document.createElement("button");
    thumb.type = "button";
    thumb.className = "thumb-item";
    thumb.innerHTML = `<b>${String(index + 1).padStart(2,"0")}</b><small>${slide.module}</small><span>${slide.title}</span>`;
    thumb.addEventListener("click",() => { go(index); closeThumbs(); });
    thumbGrid.appendChild(thumb);
  });

  const slideNodes = qa(".slide");
  const dotNodes = qa("#dots button");
  const thumbNodes = qa(".thumb-item");
  const jumpInput = q("#jumpInput");
  const moduleLabel = q("#moduleLabel");
  const pageLabel = q("#pageLabel");
  const fullscreenButton = q("#fullscreenButton");
  jumpInput.max = String(total);
  q("#jumpTotal").textContent = `/ ${total}`;
  q(".thumb-head span").textContent = `${total} 页`;

  function go(index, pushHash = true){
    current = Math.max(0,Math.min(total - 1,index));
    slideNodes.forEach((node,i) => node.classList.toggle("is-active",i === current));
    dotNodes.forEach((node,i) => node.classList.toggle("active",i === current));
    thumbNodes.forEach((node,i) => node.classList.toggle("active",i === current));
    const slide = slides[current];
    document.documentElement.style.setProperty("--progress",`${((current + 1) / total) * 100}%`);
    document.documentElement.style.setProperty("--stage",slide.color);
    moduleLabel.textContent = slide.module;
    pageLabel.textContent = `${String(current + 1).padStart(2,"0")} / ${String(total).padStart(2,"0")}`;
    jumpInput.value = String(current + 1);
    if(pushHash) history.replaceState(null,"",`#${current + 1}`);
  }

  function openThumbs(){
    q("#thumbBackdrop").hidden = false;
    q("#thumbPanel").classList.add("open");
    q("#thumbPanel").setAttribute("aria-hidden","false");
  }

  function closeThumbs(){
    q("#thumbBackdrop").hidden = true;
    q("#thumbPanel").classList.remove("open");
    q("#thumbPanel").setAttribute("aria-hidden","true");
  }

  q("#thumbButton").addEventListener("click",openThumbs);
  q("#thumbClose").addEventListener("click",closeThumbs);
  q("#thumbBackdrop").addEventListener("click",closeThumbs);
  q("#jumpButton").addEventListener("click",() => go(Number(jumpInput.value) - 1));
  jumpInput.addEventListener("keydown",(event) => { if(event.key === "Enter") go(Number(jumpInput.value) - 1); });

  fullscreenButton.addEventListener("click",async () => {
    if(!document.fullscreenElement){
      await document.documentElement.requestFullscreen?.();
    }else{
      await document.exitFullscreen?.();
    }
  });

  document.addEventListener("fullscreenchange",() => {
    fullscreenButton.textContent = document.fullscreenElement ? "退出全屏" : "全屏";
  });

  document.addEventListener("keydown",(event) => {
    if(event.target instanceof HTMLInputElement) return;
    if(event.key === "ArrowRight" || event.key === "PageDown" || event.key === " ") go(current + 1);
    if(event.key === "ArrowLeft" || event.key === "PageUp") go(current - 1);
    if(event.key === "Home") go(0);
    if(event.key === "End") go(total - 1);
    if(event.key === "Escape"){
      if(q("#thumbPanel").classList.contains("open")) closeThumbs();
      else openThumbs();
    }
  });

  window.addEventListener("hashchange",() => {
    const page = Number(location.hash.slice(1));
    if(Number.isInteger(page) && page >= 1 && page <= total) go(page - 1,false);
  });

  qa("[data-copy-button]").forEach((button) => {
    button.addEventListener("click",async () => {
      const source = q("[data-copy-source]",button.closest(".prompt-box"));
      const value = source.textContent.trim();
      let copied = false;
      try{
        await navigator.clipboard.writeText(value);
        copied = true;
      }catch{
        const helper = document.createElement("textarea");
        helper.value = value;
        helper.setAttribute("readonly","");
        helper.style.position = "fixed";
        helper.style.opacity = "0";
        document.body.appendChild(helper);
        helper.select();
        copied = document.execCommand("copy");
        helper.remove();
      }
      button.textContent = copied ? "已复制" : "请手动复制";
      button.classList.toggle("copied",copied);
      window.setTimeout(() => { button.textContent = "复制提示词"; button.classList.remove("copied"); },1600);
    });
  });

  const start = Number(location.hash.slice(1));
  go(Number.isInteger(start) && start >= 1 && start <= total ? start - 1 : 0,false);
})();
