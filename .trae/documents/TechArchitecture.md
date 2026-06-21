## 1. 架构设计

```mermaid
flowchart TD
    A["React 应用层"] --> B["3D 场景层 (R3F)"]
    A --> C["UI 控制层 (React + Tailwind)"]
    B --> D["场景元素"]
    B --> E["光照系统"]
    B --> F["动画系统"]
    B --> G["后处理效果"]
    D --> D1["长廊结构"]
    D --> D2["灯笼组件"]
    D --> D3["宫灯组件"]
    D --> D4["地面/天空"]
    E --> E1["环境光"]
    E --> E2["方向光"]
    E --> E3["灯笼点光源"]
    F --> F1["风力摆动动画"]
    F --> F2["烛光闪烁"]
    G --> G1["Bloom 泛光"]
    G --> G2["色调映射"]
    C --> C1["昼夜切换按钮"]
    C --> C1["操作提示"]
```

## 2. 技术描述

- **前端框架**：React 18 + TypeScript
- **构建工具**：Vite
- **样式方案**：TailwindCSS 3
- **3D 渲染引擎**：Three.js
- **React 3D 集成**：@react-three/fiber (R3F)
- **3D 助手库**：@react-three/drei（提供控制器、加载器等）
- **后处理效果**：@react-three/postprocessing（Bloom泛光、色调映射）
- **状态管理**：Zustand（管理昼夜模式、漫游状态）

## 3. 路由定义

| 路由 | 用途 |
|------|------|
| / | 主场景页面，3D灯笼长廊沉浸式体验 |

## 4. 数据模型

由于是纯前端展示应用，无需后端数据库。使用 Zustand store 管理运行时状态：

```typescript
// 全局状态
interface AppState {
  isNight: boolean;           // 昼夜模式
  toggleNight: () => void;    // 切换昼夜
  playerPosition: [number, number, number];  // 玩家位置
  setPlayerPosition: (pos: [number, number, number]) => void;
}
```

## 5. 项目结构

```
src/
├── components/
│   ├── scene/
│   │   ├── Corridor.tsx          # 长廊结构组件
│   │   ├── Lantern.tsx           # 单个灯笼组件
│   │   ├── LanternRow.tsx        # 灯笼阵列组件
│   │   ├── PalaceLantern.tsx     # 顶部宫灯组件
│   │   ├── Ground.tsx            # 地面组件
│   │   └── Sky.tsx               # 天空/背景组件
│   ├── controls/
│   │   └── FirstPersonControls.tsx  # 第一人称控制器
│   ├── effects/
│   │   └── PostProcessing.tsx    # 后处理效果
│   └── ui/
│       ├── NightToggle.tsx       # 昼夜切换按钮
│       └── ControlHints.tsx      # 操作提示
├── hooks/
│   └── useLanternSwing.ts        # 灯笼摆动动画Hook
├── store/
│   └── useAppStore.ts            # Zustand状态管理
├── utils/
│   └── sceneConfig.ts            # 场景配置常量
├── pages/
│   └── Home.tsx                  # 主页面
├── App.tsx
├── main.tsx
└── index.css
```

## 6. 核心技术实现要点

### 6.1 灯笼摆动动画
使用 `useFrame` Hook + 正弦函数实现自然摆动：
```
rotation.x = sin(time * speed + phase) * swingAmplitude
rotation.z = cos(time * speed * 0.7 + phase) * swingAmplitude * 0.5
```

### 6.2 光晕效果
- 灯笼内部放置 `PointLight`（暖橙色，带阴影）
- 灯笼外层使用 `MeshStandardMaterial` 的 emissive 属性
- 后处理启用 Bloom Effect，threshold=0.6, intensity=1.5

### 6.3 第一人称控制
- 使用 drei 的 `PointerLockControls` 或自定义实现
- 键盘 WASD 控制相机在 XZ 平面移动
- 鼠标控制相机 Yaw/Pitch 旋转
- 限制在长廊范围内移动

### 6.4 昼夜切换
- 控制 `scene.background` 颜色过渡
- 调整环境光/方向光强度
- 调整灯笼光源强度和 emissive 强度
- 调整雾效参数（Fog）
