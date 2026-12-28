import type { Locale } from "./config";

export type GameDictionary = {
  appName: string;
  heroTitle: string;
  controls: {
    aiExitDescription: string;
    aiExitTitle: string;
    cancel: string;
    reset: string;
    undo: string;
    language: string;
    theme: string;
    lightTheme: string;
    darkTheme: string;
    onlineExitDescription: string;
    onlineExitTitle: string;
    switchMode: string;
  };
  modes: {
    label: string;
    local: string;
    ai: string;
    room: string;
  };
  ai: {
    cancelSettingsChange: string;
    difficultyLabel: string;
    normal: string;
    hard: string;
    expert: string;
    insane: string;
    firstPlayerLabel: string;
    humanFirst: string;
    aiFirst: string;
    playerBlackAiWhite: string;
    playerWhiteAiBlack: string;
    thinking: string;
    thinkingCountdown: string;
    settingsNextGame: string;
  };
  room: {
    account: string;
    accountIdentifier: string;
    accountIdentifierPlaceholder: string;
    accountLoading: string;
    accountPassword: string;
    accountPasswordPlaceholder: string;
    accountTokenCopied: string;
    accountTokenInput: string;
    accountTokenPlaceholder: string;
    blackSeat: string;
    copyAccountToken: string;
    loginAccount: string;
    loginTab: string;
    guestSessionError: string;
    nameReservedError: string;
    registerTab: string;
    allowUndo: string;
    availableRooms: string;
    chatPlaceholder: string;
    chatSendTimeout: string;
    connected: string;
    connection: string;
    /** `{message}` is replaced with the underlying transport error. */
    connectionFailed: string;
    connectionFailedXhr: string;
    /** Client-side fallbacks for errors the server never formats. */
    joinTargetRequired: string;
    roomCodeRequired: string;
    roomError: string;
    cancelMatch: string;
    cancelWaiting: string;
    cancelRematch: string;
    copied: string;
    copyInvite: string;
    createOrJoin: string;
    createRoom: string;
    createUnlistedRoom: string;
    createUnlistedRoomHint: string;
    disconnected: string;
    downloadSgf: string;
    editIdentity: string;
    findMatch: string;
    finishAbandoned: string;
    finishDisconnect: string;
    finishDraw: string;
    finishFive: string;
    finishResign: string;
    gameRecords: string;
    gamesCount: string;
    guestAccount: string;
    hostHandle: string;
    joinExistingRoom: string;
    joinRoom: string;
    joinTarget: string;
    joinTargetPlaceholder: string;
    joinableRooms: string;
    joiningRoom: string;
    leaderboard: string;
    leaderboardAll: string;
    leaderboardDaily: string;
    leaderboardGuests: string;
    leaderboardNext: string;
    leaderboardNoEntries: string;
    leaderboardOverall: string;
    leaderboardPage: string;
    leaderboardPrevious: string;
    leaderboardRating: string;
    leaderboardRecord: string;
    leaderboardRegistered: string;
    lobbyActivityOnline: string;
    lobbyActivityWaiting: string;
    lobbyActivityPlaying: string;
    lobbyActivitySpectators: string;
    lobbyActivityServer: string;
    leaderboardSearchPlaceholder: string;
    leaderboardStreak: string;
    leaderboardStreakValue: string;
    leaderboardTodayWins: string;
    leaveRoom: string;
    leaveRoomTimeout: string;
    loading: string;
    loadingRooms: string;
    lobbyPlaying: string;
    lobbyWaiting: string;
    matchmakingSearching: string;
    moveHistory: string;
    noGameRecords: string;
    noMoves: string;
    noOnlineUsers: string;
    noRooms: string;
    noMessages: string;
    notInRoom: string;
    notReady: string;
    onlineUsers: string;
    opponentTurn: string;
    orJoinExisting: string;
    panelLabel: string;
    playerName: string;
    playerNamePlaceholder: string;
    playersCount: string;
    playWithFriends: string;
    profile: string;
    profileDraws: string;
    profileLosses: string;
    profileWins: string;
    publicChat: string;
    publicChatPlaceholder: string;
    publicHandle: string;
    publicHandlePlaceholder: string;
    publicRoom: string;
    publicRoomNotice: string;
    ready: string;
    readyAction: string;
    readyToStart: string;
    rematch: string;
    rematchPrompt: string;
    registerAccount: string;
    recordConflicted: string;
    recordMoves: string;
    recordOpponent: string;
    recordPartial: string;
    recordVerified: string;
    refreshRooms: string;
    refreshPresence: string;
    refreshLeaderboard: string;
    refreshProfile: string;
    replayMove: string;
    replayNext: string;
    replayPrevious: string;
    exitReplay: string;
    previousGame: string;
    previousGameLoading: string;
    reviewGame: string;
    resign: string;
    resultAbandoned: string;
    resultDraw: string;
    resultLoss: string;
    resultWin: string;
    roomChat: string;
    roomClosed: string;
    roomCode: string;
    roomCodePlaceholder: string;
    roomInfo: string;
    tableTabs: { chat: string; history: string; info: string };
    roomVisibility: string;
    selfStatus: string;
    sendMessage: string;
    signOutAccount: string;
    sitDown: string;
    spectatorSeat: string;
    spectatorStatus: string;
    spectators: string;
    presenceInRoom: string;
    presenceOffline: string;
    presenceOnline: string;
    presencePlaying: string;
    presenceSpectating: string;
    startGame: string;
    unready: string;
    unlistedRoom: string;
    unlistedRoomNotice: string;
    undoRequestCopy: string;
    undoRequestTitle: string;
    undoRequestsRemaining: string;
    rejectUndo: string;
    waitingForOpponent: string;
    waitingForReady: string;
    waitingForRematch: string;
    waitingForUndoResponse: string;
    watchableRooms: string;
    watchRoom: string;
    whiteSeat: string;
    you: string;
    yourSeat: string;
    yourTurn: string;
    youLose: string;
    youWin: string;
  };
  board: {
    label: string;
    point: string;
    firstMoveHint: string;
  };
  status: {
    panelLabel: string;
    title: string;
    blackTurn: string;
    whiteTurn: string;
    blackWins: string;
    whiteWins: string;
    draw: string;
    moves: string;
    blackStone: string;
    whiteStone: string;
  };
  ads: {
    placeholder: string;
    label: string;
  };
};

export type FeedbackDictionary = {
  backToGame: string;
  charCount: string;
  copiedFeedbackId: string;
  copyFeedbackId: string;
  emailLabel: string;
  emailPlaceholder: string;
  errorEmpty: string;
  errorGeneric: string;
  errorTooLong: string;
  messageLabel: string;
  messagePlaceholder: string;
  navLabel: string;
  rateLimited: string;
  submitAction: string;
  submitting: string;
  subtitle: string;
  successDesc: string;
  successTitle: string;
  title: string;
};

export type Dictionary = {
  feedback: FeedbackDictionary;
  game: GameDictionary;
  localeName: string;
};

const en = {
  localeName: "English",
  game: {
    appName: "Gomoku Online",
    heroTitle: "Play Gomoku Online",
    controls: {
      aiExitDescription: "Switching modes ends the current AI position. Pending settings remain for your next AI game.",
      aiExitTitle: "Leave this AI game?",
      cancel: "Cancel",
      reset: "New game",
      undo: "Undo",
      language: "Language",
      theme: "Theme",
      lightTheme: "Switch to light mode",
      darkTheme: "Switch to dark mode",
      onlineExitDescription: "Your seat will disconnect and can be recovered for about 60 seconds. After that grace period, you may lose by disconnect.",
      onlineExitTitle: "Leave the active online game?",
      switchMode: "Switch mode"
    },
    modes: {
      label: "Game modes",
      local: "Local two-player",
      ai: "AI",
      room: "Online PVP"
    },
    ai: {
      cancelSettingsChange: "Cancel changes",
      difficultyLabel: "AI difficulty",
      normal: "Normal",
      hard: "Hard",
      expert: "Expert",
      insane: "Insane",
      firstPlayerLabel: "First move",
      humanFirst: "You first",
      aiFirst: "AI first",
      playerBlackAiWhite: "You play black. AI plays white.",
      playerWhiteAiBlack: "You play white. AI plays black.",
      thinking: "AI thinking",
      thinkingCountdown: "AI thinking ({seconds}s)",
      settingsNextGame: "Next game: {settings}"
    },
    room: {
      account: "Account",
      accountIdentifier: "Name or Handle",
      accountIdentifierPlaceholder: "Name or @handle",
      accountLoading: "Loading",
      accountPassword: "Password",
      accountPasswordPlaceholder: "Enter password (min 6)",
      accountTokenCopied: "Token copied",
      accountTokenInput: "Account Token",
      accountTokenPlaceholder: "Original token (for token login or claiming passwordless account)",
      blackSeat: "Black",
      copyAccountToken: "Copy token",
      loginAccount: "Log in",
      loginTab: "Log in",
      guestSessionError: "Guest session expired. Starting a new session...",
      nameReservedError: "Name is registered. Please log in.",
      registerTab: "Register",
      allowUndo: "Allow",
      availableRooms: "Rooms",
      chatPlaceholder: "Message this room",
      chatSendTimeout: "Message not sent: no response from the server. Please try again.",
      connected: "Connected",
      connection: "Connection",
      connectionFailed: "Realtime connection failed: {message}",
      connectionFailedXhr:
        "Realtime connection failed: xhr poll error. Deploy with npm start after npm run build, and make sure /socket.io is proxied with WebSocket upgrade support.",
      joinTargetRequired: "Enter a room link, code, @handle, or account ID.",
      roomCodeRequired: "Enter a room code.",
      roomError: "Room error.",
      cancelMatch: "Cancel match",
      cancelWaiting: "Cancel waiting",
      cancelRematch: "Cancel rematch",
      copied: "Copied",
      copyInvite: "Copy invite",
      createOrJoin: "Create an unlisted room with a random code, or enter a link, code, or @handle.",
      createRoom: "Create room",
      createUnlistedRoom: "Create unlisted room",
      createUnlistedRoomHint: "Allocates a random room code and a share link.",
      disconnected: "Disconnected",
      downloadSgf: "Download SGF",
      editIdentity: "Edit identity",
      findMatch: "Find match",
      finishAbandoned: "Abandoned",
      finishDisconnect: "Disconnect",
      finishDraw: "Draw",
      finishFive: "Five",
      finishResign: "Resign",
      gameRecords: "Game records",
      gamesCount: "Games {count}",
      guestAccount: "Guest",
      hostHandle: "Host handle",
      joinExistingRoom: "Join existing room",
      joinRoom: "Join room",
      joinTarget: "Room link, code, or @handle",
      joinTargetPlaceholder: "https://… / ABC123 / @alice",
      joinableRooms: "Rooms to join",
      joiningRoom: "Joining room",
      leaderboard: "Rankings",
      leaderboardAll: "All",
      leaderboardDaily: "Today",
      leaderboardGuests: "Guests",
      leaderboardNext: "Next page",
      leaderboardNoEntries: "No ranked games yet",
      leaderboardOverall: "Overall",
      leaderboardPage: "{start}-{end} / {total}",
      leaderboardPrevious: "Previous page",
      leaderboardRating: "Rating {rating}",
      leaderboardRecord: "{wins}-{losses}-{draws}",
      leaderboardRegistered: "Registered",
      lobbyActivityOnline: "{count} Online",
      lobbyActivityWaiting: "{count} Open",
      lobbyActivityPlaying: "{count} Playing",
      lobbyActivitySpectators: "{count} Watching",
      lobbyActivityServer: "Live Activity",
      leaderboardSearchPlaceholder: "Search player",
      leaderboardStreak: "Streak",
      leaderboardStreakValue: "Streak {count}",
      leaderboardTodayWins: "Today {count}",
      leaveRoom: "Leave",
      leaveRoomTimeout: "Leaving the room timed out. Please try again.",
      loading: "Loading…",
      loadingRooms: "Loading rooms",
      lobbyPlaying: "Playing",
      lobbyWaiting: "Waiting",
      matchmakingSearching: "Finding match",
      moveHistory: "Move history",
      noGameRecords: "No records yet",
      noMoves: "No moves yet",
      noOnlineUsers: "No users online",
      noRooms: "No rooms open",
      noMessages: "No messages yet",
      notInRoom: "No room joined",
      notReady: "Not ready",
      onlineUsers: "Online users",
      opponentTurn: "Opponent to move",
      orJoinExisting: "or",
      panelLabel: "Online PVP",
      playerName: "Name",
      playerNamePlaceholder: "Player 1234",
      playersCount: "Players {count}/2",
      playWithFriends: "Play with friends",
      profile: "Profile",
      profileDraws: "Draws {count}",
      profileLosses: "Losses {count}",
      profileWins: "Wins {count}",
      publicChat: "Public chat",
      publicChatPlaceholder: "Message everyone",
      publicHandle: "Public handle",
      publicHandlePlaceholder: "alice (optional)",
      publicRoom: "Public",
      publicRoomNotice: "Rooms created here are public and appear in the lobby. Share the invite after creating one.",
      ready: "Ready",
      readyAction: "Ready",
      readyToStart: "Both players ready",
      rematch: "Play again",
      rematchPrompt: "Play again?",
      registerAccount: "Register",
      recordConflicted: "Conflicted",
      recordMoves: "Moves {count}",
      recordOpponent: "vs {name}",
      recordPartial: "Partial",
      recordVerified: "Verified",
      refreshRooms: "Refresh rooms",
      refreshPresence: "Refresh users",
      refreshLeaderboard: "Refresh rankings",
      refreshProfile: "Refresh profile",
      replayMove: "Move {move} / {total}",
      replayNext: "Next move",
      replayPrevious: "Previous move",
      exitReplay: "Exit replay",
      previousGame: "Previous game",
      previousGameLoading: "Loading the previous game…",
      reviewGame: "Replay",
      resign: "Resign",
      resultAbandoned: "Abandoned",
      resultDraw: "Draw",
      resultLoss: "Loss",
      resultWin: "Win",
      roomChat: "Room chat",
      roomClosed: "Room closed",
      roomCode: "Room code",
      roomCodePlaceholder: "Random code",
      roomInfo: "Room info",
      tableTabs: { chat: "Chat", history: "Moves", info: "Room info" },
      roomVisibility: "Visibility",
      selfStatus: "{name} is in the room.",
      sendMessage: "Send",
      signOutAccount: "Sign out",
      sitDown: "Sit",
      spectatorSeat: "Spectator",
      spectatorStatus: "{name} is watching.",
      spectators: "Spectators",
      presenceInRoom: "In room",
      presenceOffline: "Offline",
      presenceOnline: "Online",
      presencePlaying: "Playing",
      presenceSpectating: "Watching",
      startGame: "Start",
      unready: "Unready",
      unlistedRoom: "Unlisted",
      unlistedRoomNotice: "Unlisted rooms do not appear in the lobby. Anyone with the room code or link can still join; this is not access protection.",
      undoRequestCopy: "{name} asks to undo the last move.",
      undoRequestTitle: "Undo request",
      undoRequestsRemaining: "Undo requests: {count}",
      rejectUndo: "Reject ({seconds})",
      waitingForOpponent: "Waiting for opponent",
      waitingForReady: "Waiting for ready",
      waitingForRematch: "Waiting for the opponent to play again",
      waitingForUndoResponse: "Waiting for the opponent to answer the undo request",
      watchableRooms: "Rooms to watch",
      watchRoom: "Watch",
      whiteSeat: "White",
      you: "(you)",
      yourSeat: "Your seat",
      yourTurn: "Your move",
      youLose: "You lose",
      youWin: "You win"
    },
    board: {
      label: "15 by 15 Gomoku board",
      firstMoveHint: "Choose an intersection to place the first stone.",
      point: "Row {row}, column {col}"
    },
    status: {
      panelLabel: "Game status",
      title: "Current game",
      blackTurn: "Black to move",
      whiteTurn: "White to move",
      blackWins: "Black wins",
      whiteWins: "White wins",
      draw: "The board is full. Draw.",
      moves: "Moves played",
      blackStone: "Black stone",
      whiteStone: "White stone"
    },
    ads: {
      placeholder: "Ad placement",
      label: "Future ad placement"
    }
  },
  feedback: {
    backToGame: "Back to Game",
    charCount: "{current} / {max}",
    copiedFeedbackId: "Copied",
    copyFeedbackId: "Copy ID",
    emailLabel: "Contact Email (Optional)",
    emailPlaceholder: "Optional, in case you want us to follow up",
    errorEmpty: "Feedback message cannot be empty.",
    errorGeneric: "Failed to submit feedback. Please try again later.",
    errorTooLong: "Feedback message is too long.",
    messageLabel: "Your Feedback or Suggestion (Required)",
    messagePlaceholder: "Please describe any bugs, questions, or ideas...",
    navLabel: "Feedback",
    rateLimited: "Too many feedback submissions. Please try again later.",
    submitAction: "Submit Feedback",
    submitting: "Submitting...",
    subtitle: "Tell us about any bugs or suggestions. No account required.",
    successDesc: "Thank you for your feedback! Reference ID: {feedbackId}",
    successTitle: "Feedback Received",
    title: "Feedback & Suggestions"
  }
} satisfies Dictionary;

const zh = {
  localeName: "中文",
  game: {
    appName: "五子棋在线",
    heroTitle: "在线对弈五子棋",
    controls: {
      aiExitDescription: "切换模式会结束当前 AI 局面；待生效设置会保留到下一盘 AI 对局。",
      aiExitTitle: "离开当前 AI 对局？",
      cancel: "取消",
      reset: "新开一局",
      undo: "悔棋",
      language: "语言",
      theme: "主题",
      lightTheme: "切换到浅色模式",
      darkTheme: "切换到黑暗模式",
      onlineExitDescription: "你的席位会断开，并可在约 60 秒内恢复；超过宽限期可能因断线判负。",
      onlineExitTitle: "离开正在进行的在线对局？",
      switchMode: "切换模式"
    },
    modes: {
      label: "游戏模式",
      local: "本地双人",
      ai: "人机",
      room: "联机对战"
    },
    ai: {
      cancelSettingsChange: "取消更改",
      difficultyLabel: "AI 难度",
      normal: "普通",
      hard: "困难",
      expert: "专家",
      insane: "疯狂",
      firstPlayerLabel: "先手选择",
      humanFirst: "玩家先手",
      aiFirst: "AI 先手",
      playerBlackAiWhite: "你执黑，AI 执白。",
      playerWhiteAiBlack: "你执白，AI 执黑。",
      thinking: "AI 思考中",
      thinkingCountdown: "AI 思考中（{seconds}秒）",
      settingsNextGame: "下一局：{settings}"
    },
    room: {
      account: "账号",
      accountIdentifier: "账号或公开代号",
      accountIdentifierPlaceholder: "输入昵称或 @公开代号",
      accountLoading: "加载中",
      accountPassword: "密码",
      accountPasswordPlaceholder: "输入密码 (至少6位)",
      accountTokenCopied: "令牌已复制",
      accountTokenInput: "账号令牌",
      accountTokenPlaceholder: "原设备令牌 (用于令牌登录或认领无密码账号)",
      blackSeat: "黑棋",
      copyAccountToken: "复制令牌",
      loginAccount: "登录",
      loginTab: "登录",
      guestSessionError: "访客会话已失效，正在启动新会话...",
      nameReservedError: "该名称属于已注册玩家，请登录使用。",
      registerTab: "注册",
      allowUndo: "允许",
      availableRooms: "房间列表",
      chatPlaceholder: "发送房间消息",
      chatSendTimeout: "消息发送超时，服务器未响应，请重试。",
      connected: "已连接",
      connection: "连接",
      connectionFailed: "实时连接失败：{message}",
      connectionFailedXhr:
        "实时连接失败：xhr poll 错误。请先 npm run build 再用 npm start 部署，并确认 /socket.io 已配置 WebSocket 升级转发。",
      joinTargetRequired: "请输入房间链接、房间号、@用户名 或账号 ID。",
      roomCodeRequired: "请输入房间号。",
      roomError: "房间出错。",
      cancelMatch: "取消匹配",
      cancelWaiting: "取消等待",
      cancelRematch: "取消再战",
      copied: "已复制",
      copyInvite: "复制邀请",
      createOrJoin: "创建自动生成随机房间码的不公开房间，或输入链接、房间码、@标识加入。",
      createRoom: "创建房间",
      createUnlistedRoom: "创建不公开列出房间",
      createUnlistedRoomHint: "系统将自动分配随机房间码与邀请链接。",
      disconnected: "已断开",
      downloadSgf: "下载 SGF",
      editIdentity: "编辑身份",
      findMatch: "随机匹配",
      finishAbandoned: "中止",
      finishDisconnect: "断线",
      finishDraw: "和棋",
      finishFive: "五连",
      finishResign: "认输",
      gameRecords: "棋谱记录",
      gamesCount: "对局 {count}",
      guestAccount: "游客",
      hostHandle: "房主标识",
      joinExistingRoom: "加入已有房间",
      joinRoom: "加入房间",
      joinTarget: "房间链接、房间码或 @标识",
      joinTargetPlaceholder: "https://… / ABC123 / @alice",
      joinableRooms: "可加入",
      joiningRoom: "正在进入房间",
      leaderboard: "排行榜",
      leaderboardAll: "全部",
      leaderboardDaily: "今日",
      leaderboardGuests: "游客",
      leaderboardNext: "下一页",
      leaderboardNoEntries: "暂无排行",
      leaderboardOverall: "总榜",
      leaderboardPage: "{start}-{end} / {total}",
      leaderboardPrevious: "上一页",
      leaderboardRating: "积分 {rating}",
      leaderboardRecord: "{wins}胜 {losses}负 {draws}和",
      leaderboardRegistered: "注册",
      lobbyActivityOnline: "{count} 人在线",
      lobbyActivityWaiting: "{count} 房间待战",
      lobbyActivityPlaying: "{count} 房间对局中",
      lobbyActivitySpectators: "{count} 人观战",
      lobbyActivityServer: "大厅实时动态",
      leaderboardSearchPlaceholder: "搜索玩家",
      leaderboardStreak: "连胜",
      leaderboardStreakValue: "连胜 {count}",
      leaderboardTodayWins: "今日胜 {count}",
      leaveRoom: "离开",
      leaveRoomTimeout: "离开房间超时，请重试。",
      loading: "加载中…",
      loadingRooms: "正在加载房间",
      lobbyPlaying: "对局中",
      lobbyWaiting: "等待中",
      matchmakingSearching: "匹配中",
      moveHistory: "行棋记录",
      noGameRecords: "暂无棋谱",
      noMoves: "暂无落子",
      noOnlineUsers: "暂无在线用户",
      noRooms: "暂无房间",
      noMessages: "暂无消息",
      notInRoom: "尚未加入房间",
      notReady: "未准备",
      onlineUsers: "在线用户",
      opponentTurn: "对手回合",
      orJoinExisting: "或",
      panelLabel: "联机对战",
      playerName: "昵称",
      playerNamePlaceholder: "Player 1234",
      playersCount: "玩家 {count}/2",
      playWithFriends: "和朋友玩",
      profile: "资料",
      profileDraws: "和棋 {count}",
      profileLosses: "负 {count}",
      profileWins: "胜 {count}",
      publicChat: "公共聊天",
      publicChatPlaceholder: "发送公共消息",
      publicHandle: "公开标识",
      publicHandlePlaceholder: "alice（可选）",
      publicRoom: "公开",
      publicRoomNotice: "当前创建的房间会显示在公开大厅。创建后可复制邀请链接分享。",
      ready: "已准备",
      readyAction: "准备",
      readyToStart: "双方已准备",
      rematch: "再来一局",
      rematchPrompt: "要再来一局吗？",
      registerAccount: "注册",
      recordConflicted: "冲突",
      recordMoves: "手数 {count}",
      recordOpponent: "对手 {name}",
      recordPartial: "部分",
      recordVerified: "已验证",
      refreshRooms: "刷新房间",
      refreshPresence: "刷新用户",
      refreshLeaderboard: "刷新排行",
      refreshProfile: "刷新资料",
      replayMove: "第 {move} / {total} 手",
      replayNext: "下一手",
      replayPrevious: "上一手",
      exitReplay: "退出复盘",
      previousGame: "上一局",
      previousGameLoading: "正在加载上一局…",
      reviewGame: "复盘",
      resign: "认输",
      resultAbandoned: "中止",
      resultDraw: "和棋",
      resultLoss: "负",
      resultWin: "胜",
      roomChat: "房间聊天",
      roomClosed: "房间已关闭",
      roomCode: "房间码",
      roomCodePlaceholder: "随机房间码",
      roomInfo: "房间信息",
      tableTabs: { chat: "聊天", history: "行棋记录", info: "房间信息" },
      roomVisibility: "可见性",
      selfStatus: "{name} 已在房间中。",
      sendMessage: "发送",
      signOutAccount: "退出账号",
      sitDown: "入座",
      spectatorSeat: "观战席",
      spectatorStatus: "{name} 正在观战。",
      spectators: "观战者",
      presenceInRoom: "房间中",
      presenceOffline: "离线",
      presenceOnline: "在线",
      presencePlaying: "对局中",
      presenceSpectating: "观战中",
      startGame: "开始",
      unready: "取消准备",
      unlistedRoom: "不公开列出",
      unlistedRoomNotice: "不公开列出的房间不会出现在大厅；任何知道房间码或链接的人仍可加入，这不等于访问保护。",
      undoRequestCopy: "{name} 请求悔回上一手。",
      undoRequestTitle: "悔棋请求",
      undoRequestsRemaining: "悔棋请求：{count}",
      rejectUndo: "拒绝（{seconds}）",
      waitingForOpponent: "等待对手加入",
      waitingForReady: "等待准备",
      waitingForRematch: "等待对手选择再战",
      waitingForUndoResponse: "等待对手回应悔棋请求",
      watchableRooms: "可观战",
      watchRoom: "观战",
      whiteSeat: "白棋",
      you: "（你）",
      yourSeat: "你的座位",
      yourTurn: "轮到你落子",
      youLose: "你输了",
      youWin: "你赢了"
    },
    board: {
      label: "15 乘 15 五子棋棋盘",
      firstMoveHint: "点击棋盘上的交点落下第一子。",
      point: "第 {row} 行，第 {col} 列"
    },
    status: {
      panelLabel: "对局状态",
      title: "当前对局",
      blackTurn: "黑棋回合",
      whiteTurn: "白棋回合",
      blackWins: "黑棋获胜",
      whiteWins: "白棋获胜",
      draw: "棋盘已满，平局",
      moves: "已落子",
      blackStone: "黑棋",
      whiteStone: "白棋"
    },
    ads: {
      placeholder: "广告预留位",
      label: "未来广告位"
    }
  },
  feedback: {
    backToGame: "返回对局",
    charCount: "{current} / {max}",
    copiedFeedbackId: "已复制",
    copyFeedbackId: "复制编号",
    emailLabel: "联系邮箱（选填）",
    emailPlaceholder: "选填，方便我们与您跟进",
    errorEmpty: "反馈内容不能为空。",
    errorGeneric: "提交失败，请稍后重试。",
    errorTooLong: "反馈内容超出长度限制。",
    messageLabel: "问题描述或建议（必填）",
    messagePlaceholder: "请详细描述您遇到的问题、疑问或改进建议...",
    navLabel: "意见反馈",
    rateLimited: "提交过于频繁，请稍后再试。",
    submitAction: "提交反馈",
    submitting: "正在提交...",
    subtitle: "告诉我们您遇到的问题或改进建议，无需注册即可提交。",
    successDesc: "非常感谢您的反馈！反馈编号：{feedbackId}",
    successTitle: "反馈已送达",
    title: "用户反馈与建议"
  }
} satisfies Dictionary;

const fr = {
  localeName: "Français",
  game: {
    appName: "Gomoku en ligne",
    heroTitle: "Jouer au Gomoku en ligne",
    controls: {
      aiExitDescription: "Changer de mode met fin à la position actuelle contre l'IA. Les réglages en attente restent prévus pour la prochaine partie IA.",
      aiExitTitle: "Quitter cette partie contre l'IA ?",
      cancel: "Annuler",
      reset: "Nouvelle partie",
      undo: "Annuler",
      language: "Langue",
      theme: "Thème",
      lightTheme: "Passer au mode clair",
      darkTheme: "Passer au mode sombre",
      onlineExitDescription: "Votre siège sera déconnecté et récupérable pendant environ 60 secondes. Ensuite, vous risquez de perdre par déconnexion.",
      onlineExitTitle: "Quitter la partie en ligne en cours ?",
      switchMode: "Changer de mode"
    },
    modes: {
      label: "Modes de jeu",
      local: "Deux joueurs locaux",
      ai: "IA",
      room: "PVP en ligne"
    },
    ai: {
      cancelSettingsChange: "Annuler les changements",
      difficultyLabel: "Difficulté de l'IA",
      normal: "Normal",
      hard: "Difficile",
      expert: "Expert",
      insane: "Insane",
      firstPlayerLabel: "Premier coup",
      humanFirst: "Vous d'abord",
      aiFirst: "IA d'abord",
      playerBlackAiWhite: "Vous jouez les noirs. L'IA joue les blancs.",
      playerWhiteAiBlack: "Vous jouez les blancs. L'IA joue les noirs.",
      thinking: "L'IA réfléchit",
      thinkingCountdown: "L'IA réfléchit ({seconds}s)",
      settingsNextGame: "Prochaine partie : {settings}"
    },
    room: {
      account: "Compte",
      accountIdentifier: "Nom ou identifiant",
      accountIdentifierPlaceholder: "Nom ou @identifiant",
      accountLoading: "Chargement",
      accountPassword: "Mot de passe",
      accountPasswordPlaceholder: "Mot de passe (6 min)",
      accountTokenCopied: "Jeton copié",
      accountTokenInput: "Jeton de compte",
      accountTokenPlaceholder: "Jeton d'origine (connexion par jeton ou réclamation sans mot de passe)",
      blackSeat: "Noirs",
      copyAccountToken: "Copier le jeton",
      loginAccount: "Se connecter",
      loginTab: "Connexion",
      guestSessionError: "Session invité expirée. Démarrage d'une nouvelle session...",
      nameReservedError: "Ce nom est réservé. Veuillez vous connecter.",
      registerTab: "Inscription",
      allowUndo: "Autoriser",
      availableRooms: "Salons",
      chatPlaceholder: "Message du salon",
      chatSendTimeout: "Message non envoyé : le serveur ne répond pas. Réessayez.",
      connected: "Connecté",
      connection: "Connexion",
      connectionFailed: "Échec de la connexion en temps réel : {message}",
      connectionFailedXhr:
        "Échec de la connexion en temps réel : erreur xhr poll. Déployez avec npm start après npm run build, et assurez-vous que /socket.io est proxifié avec la mise à niveau WebSocket.",
      joinTargetRequired: "Saisissez un lien de salon, un code, un @identifiant ou un ID de compte.",
      roomCodeRequired: "Saisissez un code de salon.",
      roomError: "Erreur du salon.",
      cancelMatch: "Annuler la recherche",
      cancelWaiting: "Annuler l'attente",
      cancelRematch: "Annuler la revanche",
      copied: "Copié",
      copyInvite: "Copier l'invitation",
      createOrJoin: "Créez un salon avec un code aléatoire ou entrez un lien, un code ou un @identifiant.",
      createRoom: "Créer un salon",
      createUnlistedRoom: "Créer un salon non répertorié",
      createUnlistedRoomHint: "Attribue un code aléatoire et un lien d'invitation.",
      disconnected: "Déconnecté",
      downloadSgf: "Télécharger SGF",
      editIdentity: "Modifier l'identité",
      findMatch: "Trouver une partie",
      finishAbandoned: "Abandon",
      finishDisconnect: "Déconnexion",
      finishDraw: "Nulle",
      finishFive: "Cinq",
      finishResign: "Abandon",
      gameRecords: "Parties",
      gamesCount: "Parties {count}",
      guestAccount: "Invité",
      hostHandle: "Identifiant de l'hôte",
      joinExistingRoom: "Rejoindre un salon existant",
      joinRoom: "Rejoindre",
      joinTarget: "Lien, code ou @identifiant",
      joinTargetPlaceholder: "https://… / ABC123 / @alice",
      joinableRooms: "Salons à rejoindre",
      joiningRoom: "Connexion au salon",
      leaderboard: "Classement",
      leaderboardAll: "Tous",
      leaderboardDaily: "Aujourd'hui",
      leaderboardGuests: "Invités",
      leaderboardNext: "Page suivante",
      leaderboardNoEntries: "Aucun classement",
      leaderboardOverall: "Global",
      leaderboardPage: "{start}-{end} / {total}",
      leaderboardPrevious: "Page précédente",
      leaderboardRating: "Score {rating}",
      leaderboardRecord: "{wins}-{losses}-{draws}",
      leaderboardRegistered: "Inscrits",
      lobbyActivityOnline: "{count} en ligne",
      lobbyActivityWaiting: "{count} en attente",
      lobbyActivityPlaying: "{count} en cours",
      lobbyActivitySpectators: "{count} spectateurs",
      lobbyActivityServer: "Activité en direct",
      leaderboardSearchPlaceholder: "Rechercher un joueur",
      leaderboardStreak: "Série",
      leaderboardStreakValue: "Série {count}",
      leaderboardTodayWins: "Jour {count}",
      leaveRoom: "Quitter",
      leaveRoomTimeout: "Le délai pour quitter le salon a expiré. Réessayez.",
      loading: "Chargement…",
      loadingRooms: "Chargement des salons",
      lobbyPlaying: "En jeu",
      lobbyWaiting: "En attente",
      matchmakingSearching: "Recherche en cours",
      moveHistory: "Historique",
      noGameRecords: "Aucune partie",
      noMoves: "Aucun coup pour le moment",
      noOnlineUsers: "Aucun utilisateur en ligne",
      noRooms: "Aucun salon ouvert",
      noMessages: "Aucun message",
      notInRoom: "Aucun salon rejoint",
      notReady: "Pas prêt",
      onlineUsers: "Utilisateurs en ligne",
      opponentTurn: "À l'adversaire",
      orJoinExisting: "ou",
      panelLabel: "PVP en ligne",
      playerName: "Nom",
      playerNamePlaceholder: "Player 1234",
      playersCount: "Joueurs {count}/2",
      playWithFriends: "Jouer avec des amis",
      profile: "Profil",
      profileDraws: "Nulles {count}",
      profileLosses: "Défaites {count}",
      profileWins: "Victoires {count}",
      publicChat: "Chat public",
      publicChatPlaceholder: "Message public",
      publicHandle: "Identifiant public",
      publicHandlePlaceholder: "alice (facultatif)",
      publicRoom: "Public",
      publicRoomNotice: "Les salons créés ici sont publics et apparaissent dans le hall. Partagez l'invitation après création.",
      ready: "Prêt",
      readyAction: "Prêt",
      readyToStart: "Deux joueurs prêts",
      rematch: "Rejouer",
      rematchPrompt: "Rejouer ?",
      registerAccount: "S'inscrire",
      recordConflicted: "Conflit",
      recordMoves: "Coups {count}",
      recordOpponent: "vs {name}",
      recordPartial: "Partiel",
      recordVerified: "Vérifié",
      refreshRooms: "Actualiser les salons",
      refreshPresence: "Actualiser les utilisateurs",
      refreshLeaderboard: "Actualiser le classement",
      refreshProfile: "Actualiser le profil",
      replayMove: "Coup {move} / {total}",
      replayNext: "Coup suivant",
      replayPrevious: "Coup précédent",
      exitReplay: "Quitter la relecture",
      previousGame: "Partie précédente",
      previousGameLoading: "Chargement de la partie précédente…",
      reviewGame: "Revoir",
      resign: "Abandonner",
      resultAbandoned: "Abandon",
      resultDraw: "Nulle",
      resultLoss: "Défaite",
      resultWin: "Victoire",
      roomChat: "Chat du salon",
      roomClosed: "Salon fermé",
      roomCode: "Code du salon",
      roomCodePlaceholder: "Code aléatoire",
      roomInfo: "Infos du salon",
      tableTabs: { chat: "Chat", history: "Coups", info: "Infos" },
      roomVisibility: "Visibilité",
      selfStatus: "{name} est dans le salon.",
      sendMessage: "Envoyer",
      signOutAccount: "Déconnexion",
      sitDown: "S'asseoir",
      spectatorSeat: "Spectateur",
      spectatorStatus: "{name} regarde la partie.",
      spectators: "Spectateurs",
      presenceInRoom: "Dans un salon",
      presenceOffline: "Hors ligne",
      presenceOnline: "En ligne",
      presencePlaying: "En partie",
      presenceSpectating: "Regarde",
      startGame: "Démarrer",
      unready: "Annuler prêt",
      unlistedRoom: "Non répertorié",
      unlistedRoomNotice: "Les salons non répertoriés n'apparaissent pas dans le hall. Toute personne ayant le code ou le lien peut entrer ; ce n'est pas une protection d'accès.",
      undoRequestCopy: "{name} demande d'annuler le dernier coup.",
      undoRequestTitle: "Demande d'annulation",
      undoRequestsRemaining: "Demandes restantes : {count}",
      rejectUndo: "Refuser ({seconds})",
      waitingForOpponent: "En attente d'un adversaire",
      waitingForReady: "En attente des joueurs",
      waitingForRematch: "En attente de la revanche de l'adversaire",
      waitingForUndoResponse: "En attente de la réponse adverse à l'annulation",
      watchableRooms: "Salons à regarder",
      watchRoom: "Regarder",
      whiteSeat: "Blancs",
      you: "(vous)",
      yourSeat: "Votre couleur",
      yourTurn: "À vous de jouer",
      youLose: "Vous perdez",
      youWin: "Vous gagnez"
    },
    board: {
      label: "Plateau de Gomoku 15 par 15",
      firstMoveHint: "Sélectionnez une intersection pour poser la première pierre.",
      point: "Ligne {row}, colonne {col}"
    },
    status: {
      panelLabel: "État de la partie",
      title: "Partie en cours",
      blackTurn: "Aux noirs de jouer",
      whiteTurn: "Aux blancs de jouer",
      blackWins: "Les noirs gagnent",
      whiteWins: "Les blancs gagnent",
      draw: "Le plateau est plein. Match nul.",
      moves: "Coups joués",
      blackStone: "Pierre noire",
      whiteStone: "Pierre blanche"
    },
    ads: {
      placeholder: "Emplacement publicitaire",
      label: "Futur emplacement publicitaire"
    }
  },
  feedback: {
    backToGame: "Retour au jeu",
    charCount: "{current} / {max}",
    copiedFeedbackId: "Copié",
    copyFeedbackId: "Copier l'ID",
    emailLabel: "E-mail de contact (Optionnel)",
    emailPlaceholder: "Optionnel, pour vous recontacter si nécessaire",
    errorEmpty: "Le message de retour ne peut pas être vide.",
    errorGeneric: "Échec de l'envoi. Veuillez réessayer plus tard.",
    errorTooLong: "Le message est trop long.",
    messageLabel: "Votre retour ou suggestion (Requis)",
    messagePlaceholder: "Décrivez les problèmes rencontrés ou vos suggestions...",
    navLabel: "Commentaires",
    rateLimited: "Trop de retours envoyés. Veuillez réessayer plus tard.",
    submitAction: "Envoyer le retour",
    submitting: "Envoi en cours...",
    subtitle: "Faites-nous part de vos remarques ou suggestions. Aucun compte requis.",
    successDesc: "Merci pour votre retour ! Identifiant : {feedbackId}",
    successTitle: "Retour bien reçu",
    title: "Retours et suggestions"
  }
} satisfies Dictionary;

const es = {
  localeName: "Español",
  game: {
    appName: "Gomoku en línea",
    heroTitle: "Juega Gomoku en línea",
    controls: {
      aiExitDescription: "Cambiar de modo termina la posición actual contra la IA. Los ajustes pendientes se conservan para la próxima partida con IA.",
      aiExitTitle: "¿Salir de esta partida contra la IA?",
      cancel: "Cancelar",
      reset: "Nueva partida",
      undo: "Deshacer",
      language: "Idioma",
      theme: "Tema",
      lightTheme: "Cambiar al modo claro",
      darkTheme: "Cambiar al modo oscuro",
      onlineExitDescription: "Tu asiento se desconectará y podrá recuperarse durante unos 60 segundos. Después, puedes perder por desconexión.",
      onlineExitTitle: "¿Salir de la partida en línea activa?",
      switchMode: "Cambiar modo"
    },
    modes: {
      label: "Modos de juego",
      local: "Dos jugadores locales",
      ai: "IA",
      room: "PVP online"
    },
    ai: {
      cancelSettingsChange: "Cancelar cambios",
      difficultyLabel: "Dificultad de IA",
      normal: "Normal",
      hard: "Difícil",
      expert: "Experto",
      insane: "Insane",
      firstPlayerLabel: "Primer movimiento",
      humanFirst: "Tú primero",
      aiFirst: "IA primero",
      playerBlackAiWhite: "Juegas con negras. La IA juega con blancas.",
      playerWhiteAiBlack: "Juegas con blancas. La IA juega con negras.",
      thinking: "La IA piensa",
      thinkingCountdown: "La IA piensa ({seconds}s)",
      settingsNextGame: "Próxima partida: {settings}"
    },
    room: {
      account: "Cuenta",
      accountIdentifier: "Nombre o alias",
      accountIdentifierPlaceholder: "Nombre o @alias",
      accountLoading: "Cargando",
      accountPassword: "Contraseña",
      accountPasswordPlaceholder: "Contraseña (mín. 6)",
      accountTokenCopied: "Token copiado",
      accountTokenInput: "Token de cuenta",
      accountTokenPlaceholder: "Token original (para iniciar con token o reclamar cuenta sin contraseña)",
      blackSeat: "Negras",
      copyAccountToken: "Copiar token",
      loginAccount: "Iniciar sesión",
      loginTab: "Iniciar sesión",
      guestSessionError: "Sesión de invitado caducada. Iniciando nueva sesión...",
      nameReservedError: "Nombre reservado. Por favor inicia sesión.",
      registerTab: "Registro",
      allowUndo: "Permitir",
      availableRooms: "Salas",
      chatPlaceholder: "Mensaje de sala",
      chatSendTimeout: "Mensaje no enviado: el servidor no respondió. Inténtalo de nuevo.",
      connected: "Conectado",
      connection: "Conexión",
      connectionFailed: "Falló la conexión en tiempo real: {message}",
      connectionFailedXhr:
        "Falló la conexión en tiempo real: error de xhr poll. Despliega con npm start después de npm run build y asegúrate de que /socket.io se proxifique con soporte de WebSocket.",
      joinTargetRequired: "Introduce un enlace de sala, un código, un @usuario o un ID de cuenta.",
      roomCodeRequired: "Introduce un código de sala.",
      roomError: "Error de la sala.",
      cancelMatch: "Cancelar búsqueda",
      cancelWaiting: "Cancelar espera",
      cancelRematch: "Cancelar revancha",
      copied: "Copiado",
      copyInvite: "Copiar invitación",
      createOrJoin: "Crea una sala con código aleatorio o introduce un enlace, código o @identificador.",
      createRoom: "Crear sala",
      createUnlistedRoom: "Crear sala no listada",
      createUnlistedRoomHint: "Asigna un código aleatorio y un enlace de invitación.",
      disconnected: "Desconectado",
      downloadSgf: "Descargar SGF",
      editIdentity: "Editar identidad",
      findMatch: "Buscar partida",
      finishAbandoned: "Abandonada",
      finishDisconnect: "Desconexión",
      finishDraw: "Empate",
      finishFive: "Cinco",
      finishResign: "Rendición",
      gameRecords: "Partidas",
      gamesCount: "Partidas {count}",
      guestAccount: "Invitado",
      hostHandle: "Identificador del anfitrión",
      joinExistingRoom: "Unirse a una sala existente",
      joinRoom: "Unirse",
      joinTarget: "Enlace, código o @identificador",
      joinTargetPlaceholder: "https://… / ABC123 / @alice",
      joinableRooms: "Salas disponibles",
      joiningRoom: "Entrando en la sala",
      leaderboard: "Ranking",
      leaderboardAll: "Todos",
      leaderboardDaily: "Hoy",
      leaderboardGuests: "Invitados",
      leaderboardNext: "Página siguiente",
      leaderboardNoEntries: "Sin ranking",
      leaderboardOverall: "General",
      leaderboardPage: "{start}-{end} / {total}",
      leaderboardPrevious: "Página anterior",
      leaderboardRating: "Puntos {rating}",
      leaderboardRecord: "{wins}-{losses}-{draws}",
      leaderboardRegistered: "Registrados",
      lobbyActivityOnline: "{count} en línea",
      lobbyActivityWaiting: "{count} esperando",
      lobbyActivityPlaying: "{count} en juego",
      lobbyActivitySpectators: "{count} espectadores",
      lobbyActivityServer: "Actividad en vivo",
      leaderboardSearchPlaceholder: "Buscar jugador",
      leaderboardStreak: "Racha",
      leaderboardStreakValue: "Racha {count}",
      leaderboardTodayWins: "Hoy {count}",
      leaveRoom: "Salir",
      leaveRoomTimeout: "Se agotó el tiempo para salir de la sala. Inténtalo de nuevo.",
      loading: "Cargando…",
      loadingRooms: "Cargando salas",
      lobbyPlaying: "En juego",
      lobbyWaiting: "Esperando",
      matchmakingSearching: "Buscando partida",
      moveHistory: "Historial de jugadas",
      noGameRecords: "Sin partidas",
      noMoves: "Aún no hay jugadas",
      noOnlineUsers: "Sin usuarios en línea",
      noRooms: "No hay salas",
      noMessages: "Sin mensajes",
      notInRoom: "Sin sala",
      notReady: "No listo",
      onlineUsers: "Usuarios en línea",
      opponentTurn: "Turno del rival",
      orJoinExisting: "o",
      panelLabel: "PVP online",
      playerName: "Nombre",
      playerNamePlaceholder: "Player 1234",
      playersCount: "Jugadores {count}/2",
      playWithFriends: "Jugar con amigos",
      profile: "Perfil",
      profileDraws: "Empates {count}",
      profileLosses: "Derrotas {count}",
      profileWins: "Victorias {count}",
      publicChat: "Chat público",
      publicChatPlaceholder: "Mensaje público",
      publicHandle: "Identificador público",
      publicHandlePlaceholder: "alice (opcional)",
      publicRoom: "Pública",
      publicRoomNotice: "Las salas creadas aquí son públicas y aparecen en el vestíbulo. Comparte la invitación después de crearla.",
      ready: "Listo",
      readyAction: "Listo",
      readyToStart: "Ambos listos",
      rematch: "Jugar de nuevo",
      rematchPrompt: "¿Jugar de nuevo?",
      registerAccount: "Registrarse",
      recordConflicted: "Conflicto",
      recordMoves: "Movimientos {count}",
      recordOpponent: "vs {name}",
      recordPartial: "Parcial",
      recordVerified: "Verificada",
      refreshRooms: "Actualizar salas",
      refreshPresence: "Actualizar usuarios",
      refreshLeaderboard: "Actualizar ranking",
      refreshProfile: "Actualizar perfil",
      replayMove: "Movimiento {move} / {total}",
      replayNext: "Movimiento siguiente",
      replayPrevious: "Movimiento anterior",
      exitReplay: "Salir de la repetición",
      previousGame: "Partida anterior",
      previousGameLoading: "Cargando la partida anterior…",
      reviewGame: "Repetición",
      resign: "Rendirse",
      resultAbandoned: "Abandonada",
      resultDraw: "Empate",
      resultLoss: "Derrota",
      resultWin: "Victoria",
      roomChat: "Chat de sala",
      roomClosed: "Sala cerrada",
      roomCode: "Código",
      roomCodePlaceholder: "Código aleatorio",
      roomInfo: "Información de la sala",
      tableTabs: { chat: "Chat", history: "Jugadas", info: "Sala" },
      roomVisibility: "Visibilidad",
      selfStatus: "{name} está en la sala.",
      sendMessage: "Enviar",
      signOutAccount: "Salir",
      sitDown: "Sentarse",
      spectatorSeat: "Espectador",
      spectatorStatus: "{name} está mirando.",
      spectators: "Espectadores",
      presenceInRoom: "En sala",
      presenceOffline: "Desconectado",
      presenceOnline: "En línea",
      presencePlaying: "Jugando",
      presenceSpectating: "Mirando",
      startGame: "Empezar",
      unready: "No listo",
      unlistedRoom: "No listada",
      unlistedRoomNotice: "Las salas no listadas no aparecen en el vestíbulo. Cualquiera con el código o el enlace puede entrar; esto no es protección de acceso.",
      undoRequestCopy: "{name} pide deshacer el último movimiento.",
      undoRequestTitle: "Solicitud de deshacer",
      undoRequestsRemaining: "Solicitudes restantes: {count}",
      rejectUndo: "Rechazar ({seconds})",
      waitingForOpponent: "Esperando rival",
      waitingForReady: "Esperando listos",
      waitingForRematch: "Esperando la revancha del oponente",
      waitingForUndoResponse: "Esperando la respuesta del rival a deshacer",
      watchableRooms: "Salas para mirar",
      watchRoom: "Mirar",
      whiteSeat: "Blancas",
      you: "(tú)",
      yourSeat: "Tu color",
      yourTurn: "Tu turno",
      youLose: "Pierdes",
      youWin: "Ganas"
    },
    board: {
      label: "Tablero de Gomoku de 15 por 15",
      firstMoveHint: "Elige una intersección para colocar la primera ficha.",
      point: "Fila {row}, columna {col}"
    },
    status: {
      panelLabel: "Estado de la partida",
      title: "Partida actual",
      blackTurn: "Turno de negras",
      whiteTurn: "Turno de blancas",
      blackWins: "Ganan las negras",
      whiteWins: "Ganan las blancas",
      draw: "El tablero está lleno. Empate.",
      moves: "Movimientos jugados",
      blackStone: "Piedra negra",
      whiteStone: "Piedra blanca"
    },
    ads: {
      placeholder: "Espacio para anuncio",
      label: "Futuro espacio publicitario"
    }
  },
  feedback: {
    backToGame: "Volver al juego",
    charCount: "{current} / {max}",
    copiedFeedbackId: "Copiado",
    copyFeedbackId: "Copiar ID",
    emailLabel: "Correo de contacto (Opcional)",
    emailPlaceholder: "Opcional, por si deseas que te contactemos",
    errorEmpty: "El mensaje de comentarios no puede estar vacío.",
    errorGeneric: "No se pudo enviar el comentario. Inténtalo de nuevo más tarde.",
    errorTooLong: "El mensaje de comentarios es demasiado largo.",
    messageLabel: "Tus comentarios o sugerencias (Obligatorio)",
    messagePlaceholder: "Describe cualquier error, duda o idea...",
    navLabel: "Comentarios",
    rateLimited: "Demasiados envíos de comentarios. Inténtalo de nuevo más tarde.",
    submitAction: "Enviar comentarios",
    submitting: "Enviando...",
    subtitle: "Cuéntanos sobre cualquier error o sugerencia. No se requiere cuenta.",
    successDesc: "¡Gracias por tus comentarios! ID de referencia: {feedbackId}",
    successTitle: "Comentarios recibidos",
    title: "Comentarios y sugerencias"
  }
} satisfies Dictionary;

const ru = {
  localeName: "Русский",
  game: {
    appName: "Гомоку онлайн",
    heroTitle: "Играйте в гомоку онлайн",
    controls: {
      aiExitDescription: "Смена режима завершит текущую позицию с ИИ. Отложенные настройки сохранятся для следующей игры с ИИ.",
      aiExitTitle: "Выйти из этой игры с ИИ?",
      cancel: "Отмена",
      reset: "Новая игра",
      undo: "Отменить",
      language: "Язык",
      theme: "Тема",
      lightTheme: "Включить светлую тему",
      darkTheme: "Включить темную тему",
      onlineExitDescription: "Ваше место отключится, но его можно восстановить примерно в течение 60 секунд. После этого возможно поражение из-за отключения.",
      onlineExitTitle: "Выйти из активной онлайн-игры?",
      switchMode: "Сменить режим"
    },
    modes: {
      label: "Режимы игры",
      local: "Два игрока",
      ai: "ИИ",
      room: "Онлайн PVP"
    },
    ai: {
      cancelSettingsChange: "Отменить изменения",
      difficultyLabel: "Сложность ИИ",
      normal: "Обычно",
      hard: "Сложно",
      expert: "Эксперт",
      insane: "Insane",
      firstPlayerLabel: "Первый ход",
      humanFirst: "Вы первые",
      aiFirst: "ИИ первый",
      playerBlackAiWhite: "Вы играете черными. ИИ играет белыми.",
      playerWhiteAiBlack: "Вы играете белыми. ИИ играет черными.",
      thinking: "ИИ думает",
      thinkingCountdown: "ИИ думает ({seconds} с)",
      settingsNextGame: "Следующая игра: {settings}"
    },
    room: {
      account: "Аккаунт",
      accountIdentifier: "Имя или псевдоним",
      accountIdentifierPlaceholder: "Имя или @псевдоним",
      accountLoading: "Загрузка",
      accountPassword: "Пароль",
      accountPasswordPlaceholder: "Пароль (от 6 симв.)",
      accountTokenCopied: "Токен скопирован",
      accountTokenInput: "Токен аккаунта",
      accountTokenPlaceholder: "Исходный токен (для входа по токену или привязки без пароля)",
      blackSeat: "Черные",
      copyAccountToken: "Копировать токен",
      loginAccount: "Войти",
      loginTab: "Вход",
      guestSessionError: "Сессия гостя истекла. Запуск новой сессии...",
      nameReservedError: "Имя занято. Пожалуйста, войдите.",
      registerTab: "Регистрация",
      allowUndo: "Разрешить",
      availableRooms: "Комнаты",
      chatPlaceholder: "Сообщение в комнату",
      chatSendTimeout: "Сообщение не отправлено: сервер не ответил. Повторите попытку.",
      connected: "Подключен",
      connection: "Связь",
      connectionFailed: "Не удалось установить соединение в реальном времени: {message}",
      connectionFailedXhr:
        "Не удалось установить соединение в реальном времени: ошибка xhr poll. Разверните через npm start после npm run build и убедитесь, что /socket.io проксируется с поддержкой WebSocket.",
      joinTargetRequired: "Введите ссылку на комнату, код, @имя или ID аккаунта.",
      roomCodeRequired: "Введите код комнаты.",
      roomError: "Ошибка комнаты.",
      cancelMatch: "Отменить поиск",
      cancelWaiting: "Отменить ожидание",
      cancelRematch: "Отменить реванш",
      copied: "Скопировано",
      copyInvite: "Копировать ссылку",
      createOrJoin: "Создайте комнату со случайным кодом или введите ссылку, код либо @идентификатор.",
      createRoom: "Создать комнату",
      createUnlistedRoom: "Создать комнату не в списке",
      createUnlistedRoomHint: "Генерирует случайный код и ссылку-приглашение.",
      disconnected: "Отключен",
      downloadSgf: "Скачать SGF",
      editIdentity: "Изменить имя",
      findMatch: "Найти игру",
      finishAbandoned: "Прервана",
      finishDisconnect: "Отключение",
      finishDraw: "Ничья",
      finishFive: "Пять",
      finishResign: "Сдача",
      gameRecords: "Партии",
      gamesCount: "Партии {count}",
      guestAccount: "Гость",
      hostHandle: "Идентификатор хозяина",
      joinExistingRoom: "Войти в существующую комнату",
      joinRoom: "Войти",
      joinTarget: "Ссылка, код или @идентификатор",
      joinTargetPlaceholder: "https://… / ABC123 / @alice",
      joinableRooms: "Комнаты для входа",
      joiningRoom: "Вход в комнату",
      leaderboard: "Рейтинг",
      leaderboardAll: "Все",
      leaderboardDaily: "Сегодня",
      leaderboardGuests: "Гости",
      leaderboardNext: "Следующая",
      leaderboardNoEntries: "Рейтинга пока нет",
      leaderboardOverall: "Общий",
      leaderboardPage: "{start}-{end} / {total}",
      leaderboardPrevious: "Предыдущая",
      leaderboardRating: "Рейтинг {rating}",
      leaderboardRecord: "{wins}-{losses}-{draws}",
      leaderboardRegistered: "Зарегистр.",
      lobbyActivityOnline: "{count} онлайн",
      lobbyActivityWaiting: "{count} ждут",
      lobbyActivityPlaying: "{count} играют",
      lobbyActivitySpectators: "{count} смотрят",
      lobbyActivityServer: "Активность в реальном времени",
      leaderboardSearchPlaceholder: "Поиск игрока",
      leaderboardStreak: "Серия",
      leaderboardStreakValue: "Серия {count}",
      leaderboardTodayWins: "Сегодня {count}",
      leaveRoom: "Выйти",
      leaveRoomTimeout: "Не удалось вовремя выйти из комнаты. Повторите попытку.",
      loading: "Загрузка…",
      loadingRooms: "Загрузка комнат",
      lobbyPlaying: "Идет игра",
      lobbyWaiting: "Ожидание",
      matchmakingSearching: "Поиск игры",
      moveHistory: "История ходов",
      noGameRecords: "Нет партий",
      noMoves: "Ходов пока нет",
      noOnlineUsers: "Нет пользователей онлайн",
      noRooms: "Нет открытых комнат",
      noMessages: "Сообщений пока нет",
      notInRoom: "Комната не выбрана",
      notReady: "Не готов",
      onlineUsers: "Пользователи онлайн",
      opponentTurn: "Ход соперника",
      orJoinExisting: "или",
      panelLabel: "Онлайн PVP",
      playerName: "Имя",
      playerNamePlaceholder: "Player 1234",
      playersCount: "Игроки {count}/2",
      playWithFriends: "Играть с друзьями",
      profile: "Профиль",
      profileDraws: "Ничьи {count}",
      profileLosses: "Поражения {count}",
      profileWins: "Победы {count}",
      publicChat: "Общий чат",
      publicChatPlaceholder: "Сообщение всем",
      publicHandle: "Публичный идентификатор",
      publicHandlePlaceholder: "alice (необязательно)",
      publicRoom: "Публичная",
      publicRoomNotice: "Созданные здесь комнаты публичны и видны в лобби. После создания поделитесь ссылкой.",
      ready: "Готов",
      readyAction: "Готов",
      readyToStart: "Оба готовы",
      rematch: "Сыграть ещё раз",
      rematchPrompt: "Сыграть ещё раз?",
      registerAccount: "Регистрация",
      recordConflicted: "Конфликт",
      recordMoves: "Ходы {count}",
      recordOpponent: "vs {name}",
      recordPartial: "Частично",
      recordVerified: "Проверено",
      refreshRooms: "Обновить комнаты",
      refreshPresence: "Обновить пользователей",
      refreshLeaderboard: "Обновить рейтинг",
      refreshProfile: "Обновить профиль",
      replayMove: "Ход {move} / {total}",
      replayNext: "Следующий ход",
      replayPrevious: "Предыдущий ход",
      exitReplay: "Выйти из повтора",
      previousGame: "Предыдущая игра",
      previousGameLoading: "Загрузка предыдущей игры…",
      reviewGame: "Повтор",
      resign: "Сдаться",
      resultAbandoned: "Прервана",
      resultDraw: "Ничья",
      resultLoss: "Поражение",
      resultWin: "Победа",
      roomChat: "Чат комнаты",
      roomClosed: "Комната закрыта",
      roomCode: "Код комнаты",
      roomCodePlaceholder: "Случайный код",
      roomInfo: "Информация о комнате",
      tableTabs: { chat: "Чат", history: "Ходы", info: "Комната" },
      roomVisibility: "Видимость",
      selfStatus: "{name} в комнате.",
      sendMessage: "Отправить",
      signOutAccount: "Выйти",
      sitDown: "Сесть",
      spectatorSeat: "Зритель",
      spectatorStatus: "{name} наблюдает за игрой.",
      spectators: "Зрители",
      presenceInRoom: "В комнате",
      presenceOffline: "Офлайн",
      presenceOnline: "Онлайн",
      presencePlaying: "Играет",
      presenceSpectating: "Смотрит",
      startGame: "Старт",
      unready: "Не готов",
      unlistedRoom: "Не в списке",
      unlistedRoomNotice: "Комнаты не из списка не видны в лобби. Любой, у кого есть код или ссылка, может войти; это не защита доступа.",
      undoRequestCopy: "{name} просит отменить последний ход.",
      undoRequestTitle: "Запрос отмены",
      undoRequestsRemaining: "Запросов осталось: {count}",
      rejectUndo: "Отклонить ({seconds})",
      waitingForOpponent: "Ожидание соперника",
      waitingForReady: "Ожидание готовности",
      waitingForRematch: "Ожидание решения соперника о реванше",
      waitingForUndoResponse: "Ожидание ответа соперника на отмену хода",
      watchableRooms: "Комнаты для просмотра",
      watchRoom: "Смотреть",
      whiteSeat: "Белые",
      you: "(вы)",
      yourSeat: "Ваш цвет",
      yourTurn: "Ваш ход",
      youLose: "Вы проиграли",
      youWin: "Вы выиграли"
    },
    board: {
      label: "Доска гомоку 15 на 15",
      firstMoveHint: "Выберите пересечение для первого хода.",
      point: "Строка {row}, столбец {col}"
    },
    status: {
      panelLabel: "Статус игры",
      title: "Текущая партия",
      blackTurn: "Ход черных",
      whiteTurn: "Ход белых",
      blackWins: "Черные победили",
      whiteWins: "Белые победили",
      draw: "Доска заполнена. Ничья.",
      moves: "Сделано ходов",
      blackStone: "Черный камень",
      whiteStone: "Белый камень"
    },
    ads: {
      placeholder: "Место для рекламы",
      label: "Будущее место для рекламы"
    }
  },
  feedback: {
    backToGame: "Вернуться в игру",
    charCount: "{current} / {max}",
    copiedFeedbackId: "Скопировано",
    copyFeedbackId: "Копировать ID",
    emailLabel: "Контактный email (необязательно)",
    emailPlaceholder: "Необязательно, если вы хотите получить ответ",
    errorEmpty: "Текст отзыва не может быть пустым.",
    errorGeneric: "Не удалось отправить отзыв. Повторите попытку позже.",
    errorTooLong: "Текст отзыва слишком длинный.",
    messageLabel: "Ваш отзыв или предложение (обязательно)",
    messagePlaceholder: "Опишите найденные ошибки, вопросы или идеи...",
    navLabel: "Обратная связь",
    rateLimited: "Слишком много запросов. Повторите попытку позже.",
    submitAction: "Отправить отзыв",
    submitting: "Отправка...",
    subtitle: "Сообщите нам об ошибках или предложениях. Регистрация не требуется.",
    successDesc: "Спасибо за ваш отзыв! Номер обращения: {feedbackId}",
    successTitle: "Отзыв отправлен",
    title: "Отзывы и предложения"
  }
} satisfies Dictionary;

const ar = {
  localeName: "العربية",
  game: {
    appName: "غوموكو على الإنترنت",
    heroTitle: "العب غوموكو على الإنترنت",
    controls: {
      aiExitDescription: "سيؤدي تبديل الوضع إلى إنهاء وضعية اللعب الحالية ضد الذكاء الاصطناعي. تبقى الإعدادات المؤجلة للمباراة التالية.",
      aiExitTitle: "مغادرة مباراة الذكاء الاصطناعي؟",
      cancel: "إلغاء",
      reset: "لعبة جديدة",
      undo: "تراجع",
      language: "اللغة",
      theme: "السمة",
      lightTheme: "التبديل إلى الوضع الفاتح",
      darkTheme: "التبديل إلى الوضع الداكن",
      onlineExitDescription: "سيتم قطع اتصال مقعدك ويمكن استعادته لنحو 60 ثانية. بعد المهلة قد تخسر بسبب انقطاع الاتصال.",
      onlineExitTitle: "مغادرة المباراة المتصلة الجارية؟",
      switchMode: "تبديل الوضع"
    },
    modes: {
      label: "أوضاع اللعب",
      local: "لاعبان محليان",
      ai: "الذكاء الاصطناعي",
      room: "مبارزة عبر الإنترنت"
    },
    ai: {
      cancelSettingsChange: "إلغاء التغييرات",
      difficultyLabel: "صعوبة الذكاء الاصطناعي",
      normal: "عادي",
      hard: "صعب",
      expert: "خبير",
      insane: "Insane",
      firstPlayerLabel: "النقلة الأولى",
      humanFirst: "أنت أولا",
      aiFirst: "الذكاء أولا",
      playerBlackAiWhite: "أنت تلعب بالأسود. الذكاء الاصطناعي يلعب بالأبيض.",
      playerWhiteAiBlack: "أنت تلعب بالأبيض. الذكاء الاصطناعي يلعب بالأسود.",
      thinking: "الذكاء الاصطناعي يفكر",
      thinkingCountdown: "الذكاء الاصطناعي يفكر ({seconds} ث)",
      settingsNextGame: "المباراة التالية: {settings}"
    },
    room: {
      account: "الحساب",
      accountIdentifier: "الاسم أو المعرّف",
      accountIdentifierPlaceholder: "الاسم أو @المعرّف",
      accountLoading: "تحميل",
      accountPassword: "كلمة المرور",
      accountPasswordPlaceholder: "كلمة المرور (6 على الأقل)",
      accountTokenCopied: "تم نسخ الرمز",
      accountTokenInput: "رمز الحساب",
      accountTokenPlaceholder: "الرمز الأصلي (لتسجيل الدخول بالرمز أو المطالبة بحساب بدون كلمة مرور)",
      blackSeat: "الأسود",
      copyAccountToken: "نسخ الرمز",
      loginAccount: "تسجيل الدخول",
      loginTab: "دخول",
      guestSessionError: "انتهت جلسة الضيف. جارٍ بدء جلسة جديدة...",
      nameReservedError: "هذا الاسم مسجل. يرجى تسجيل الدخول.",
      registerTab: "تسجيل",
      allowUndo: "السماح",
      availableRooms: "الغرف",
      chatPlaceholder: "رسالة الغرفة",
      chatSendTimeout: "لم تُرسل الرسالة: لم يستجب الخادم. حاول مرة أخرى.",
      connected: "متصل",
      connection: "الاتصال",
      connectionFailed: "فشل الاتصال المباشر: {message}",
      connectionFailedXhr:
        "فشل الاتصال المباشر: خطأ xhr poll. انشر باستخدام npm start بعد npm run build، وتأكد من تمرير /socket.io عبر وكيل يدعم ترقية WebSocket.",
      joinTargetRequired: "أدخل رابط الغرفة أو رمزها أو @المعرّف أو معرّف الحساب.",
      roomCodeRequired: "أدخل رمز الغرفة.",
      roomError: "خطأ في الغرفة.",
      cancelMatch: "إلغاء البحث",
      cancelWaiting: "إلغاء الانتظار",
      cancelRematch: "إلغاء إعادة اللعب",
      copied: "تم النسخ",
      copyInvite: "نسخ الدعوة",
      createOrJoin: "أنشئ غرفة برمز عشوائي، أو أدخل رابطًا أو رمزًا أو @معرّفًا للانضمام.",
      createRoom: "إنشاء غرفة",
      createUnlistedRoom: "إنشاء غرفة غير مدرجة",
      createUnlistedRoomHint: "يخصص رمز غرفة عشوائيًا ورابط دعوة.",
      disconnected: "غير متصل",
      downloadSgf: "تنزيل SGF",
      editIdentity: "تعديل الهوية",
      findMatch: "بحث عن مباراة",
      finishAbandoned: "متروكة",
      finishDisconnect: "انقطاع",
      finishDraw: "تعادل",
      finishFive: "خمسة",
      finishResign: "استسلام",
      gameRecords: "السجلات",
      gamesCount: "الألعاب {count}",
      guestAccount: "ضيف",
      hostHandle: "معرّف المضيف",
      joinExistingRoom: "الانضمام إلى غرفة موجودة",
      joinRoom: "انضمام",
      joinTarget: "رابط أو رمز أو @معرّف",
      joinTargetPlaceholder: "https://… / ABC123 / @alice",
      joinableRooms: "غرف للانضمام",
      joiningRoom: "جارٍ الانضمام إلى الغرفة",
      leaderboard: "الترتيب",
      leaderboardAll: "الكل",
      leaderboardDaily: "اليوم",
      leaderboardGuests: "ضيوف",
      leaderboardNext: "التالي",
      leaderboardNoEntries: "لا يوجد ترتيب",
      leaderboardOverall: "عام",
      leaderboardPage: "{start}-{end} / {total}",
      leaderboardPrevious: "السابق",
      leaderboardRating: "التقييم {rating}",
      leaderboardRecord: "{wins}-{losses}-{draws}",
      leaderboardRegistered: "مسجلون",
      lobbyActivityOnline: "{count} متصل",
      lobbyActivityWaiting: "{count} في الانتظار",
      lobbyActivityPlaying: "{count} يلعبون",
      lobbyActivitySpectators: "{count} مشاهدين",
      lobbyActivityServer: "النشاط المباشر",
      leaderboardSearchPlaceholder: "بحث عن لاعب",
      leaderboardStreak: "سلسلة",
      leaderboardStreakValue: "سلسلة {count}",
      leaderboardTodayWins: "اليوم {count}",
      leaveRoom: "مغادرة",
      leaveRoomTimeout: "انتهت مهلة مغادرة الغرفة. حاول مرة أخرى.",
      loading: "جارٍ التحميل…",
      loadingRooms: "جار تحميل الغرف",
      lobbyPlaying: "قيد اللعب",
      lobbyWaiting: "انتظار",
      matchmakingSearching: "جار البحث",
      moveHistory: "سجل النقلات",
      noGameRecords: "لا توجد سجلات",
      noMoves: "لا توجد نقلات بعد",
      noOnlineUsers: "لا يوجد مستخدمون متصلون",
      noRooms: "لا توجد غرف مفتوحة",
      noMessages: "لا توجد رسائل بعد",
      notInRoom: "لا توجد غرفة",
      notReady: "غير جاهز",
      onlineUsers: "المستخدمون المتصلون",
      opponentTurn: "دور الخصم",
      orJoinExisting: "أو",
      panelLabel: "مبارزة عبر الإنترنت",
      playerName: "الاسم",
      playerNamePlaceholder: "Player 1234",
      playersCount: "اللاعبون {count}/2",
      playWithFriends: "اللعب مع الأصدقاء",
      profile: "الملف",
      profileDraws: "تعادل {count}",
      profileLosses: "خسائر {count}",
      profileWins: "انتصارات {count}",
      publicChat: "الدردشة العامة",
      publicChatPlaceholder: "رسالة للجميع",
      publicHandle: "المعرّف العام",
      publicHandlePlaceholder: "alice (اختياري)",
      publicRoom: "عامة",
      publicRoomNotice: "الغرف المنشأة هنا عامة وتظهر في الردهة. شارك رابط الدعوة بعد الإنشاء.",
      ready: "جاهز",
      readyAction: "جاهز",
      readyToStart: "اللاعبان جاهزان",
      rematch: "العب مرة أخرى",
      rematchPrompt: "هل تريد اللعب مرة أخرى؟",
      registerAccount: "تسجيل",
      recordConflicted: "تعارض",
      recordMoves: "النقلات {count}",
      recordOpponent: "ضد {name}",
      recordPartial: "جزئي",
      recordVerified: "مؤكد",
      refreshRooms: "تحديث الغرف",
      refreshPresence: "تحديث المستخدمين",
      refreshLeaderboard: "تحديث الترتيب",
      refreshProfile: "تحديث الملف",
      replayMove: "النقلة {move} / {total}",
      replayNext: "النقلة التالية",
      replayPrevious: "النقلة السابقة",
      exitReplay: "إنهاء الإعادة",
      previousGame: "المباراة السابقة",
      previousGameLoading: "جارٍ تحميل المباراة السابقة…",
      reviewGame: "إعادة العرض",
      resign: "استسلام",
      resultAbandoned: "متروكة",
      resultDraw: "تعادل",
      resultLoss: "خسارة",
      resultWin: "فوز",
      roomChat: "دردشة الغرفة",
      roomClosed: "الغرفة مغلقة",
      roomCode: "رمز الغرفة",
      roomCodePlaceholder: "رمز عشوائي",
      roomInfo: "معلومات الغرفة",
      tableTabs: { chat: "الدردشة", history: "النقلات", info: "الغرفة" },
      roomVisibility: "الظهور",
      selfStatus: "{name} داخل الغرفة.",
      sendMessage: "إرسال",
      signOutAccount: "خروج",
      sitDown: "جلوس",
      spectatorSeat: "مشاهد",
      spectatorStatus: "{name} يشاهد المباراة.",
      spectators: "المشاهدون",
      presenceInRoom: "داخل غرفة",
      presenceOffline: "غير متصل",
      presenceOnline: "متصل",
      presencePlaying: "يلعب",
      presenceSpectating: "يشاهد",
      startGame: "بدء",
      unready: "إلغاء الجاهزية",
      unlistedRoom: "غير مدرجة",
      unlistedRoomNotice: "الغرف غير المدرجة لا تظهر في الردهة. يمكن لأي شخص لديه الرمز أو الرابط الانضمام؛ وهذا ليس حماية وصول.",
      undoRequestCopy: "{name} يطلب التراجع عن النقلة الأخيرة.",
      undoRequestTitle: "طلب تراجع",
      undoRequestsRemaining: "طلبات التراجع: {count}",
      rejectUndo: "رفض ({seconds})",
      waitingForOpponent: "بانتظار الخصم",
      waitingForReady: "بانتظار الجاهزية",
      waitingForRematch: "بانتظار اختيار الخصم لإعادة اللعب",
      waitingForUndoResponse: "بانتظار رد الخصم على طلب التراجع",
      watchableRooms: "غرف للمشاهدة",
      watchRoom: "مشاهدة",
      whiteSeat: "الأبيض",
      you: "(أنت)",
      yourSeat: "لونك",
      yourTurn: "دورك",
      youLose: "خسرت",
      youWin: "فزت"
    },
    board: {
      label: "لوحة غوموكو 15 في 15",
      firstMoveHint: "اختر نقطة تقاطع لوضع الحجر الأول.",
      point: "الصف {row}، العمود {col}"
    },
    status: {
      panelLabel: "حالة اللعبة",
      title: "اللعبة الحالية",
      blackTurn: "دور الأسود",
      whiteTurn: "دور الأبيض",
      blackWins: "فاز الأسود",
      whiteWins: "فاز الأبيض",
      draw: "امتلأت اللوحة. تعادل.",
      moves: "النقلات الملعوبة",
      blackStone: "حجر أسود",
      whiteStone: "حجر أبيض"
    },
    ads: {
      placeholder: "مساحة إعلانية",
      label: "مساحة إعلان مستقبلية"
    }
  },
  feedback: {
    backToGame: "العودة إلى اللعبة",
    charCount: "{current} / {max}",
    copiedFeedbackId: "تم النسخ",
    copyFeedbackId: "نسخ المعرّف",
    emailLabel: "البريد الإلكتروني للتواصل (اختياري)",
    emailPlaceholder: "اختياري، في حال رغبت في متابعتنا معك",
    errorEmpty: "لا يمكن أن تكون رسالة الملاحظات فارغة.",
    errorGeneric: "فشل إرسال الملاحظات. يُرجى المحاولة مرة أخرى لاحقًا.",
    errorTooLong: "رسالة الملاحظات طويلة جدًا.",
    messageLabel: "ملاحظاتك أو اقتراحاتك (مطلوب)",
    messagePlaceholder: "يُرجى وصف أي أخطاء أو أسئلة أو أفكار لديك...",
    navLabel: "الملاحظات",
    rateLimited: "تم إرسال عدد كبير من الملاحظات. يُرجى المحاولة مرة أخرى لاحقًا.",
    submitAction: "إرسال الملاحظات",
    submitting: "جارٍ الإرسال...",
    subtitle: "أخبرنا عن أي مشاكل أو اقتراحات، بدون الحاجة إلى حساب.",
    successDesc: "شكرًا لك على ملاحظاتك! الرقم المرجعي: {feedbackId}",
    successTitle: "تم استلام الملاحظات",
    title: "الملاحظات والاقتراحات"
  }
} satisfies Dictionary;

export const dictionaries = {
  en,
  zh,
  fr,
  es,
  ru,
  ar
} satisfies Record<Locale, Dictionary>;

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? dictionaries.en;
}
