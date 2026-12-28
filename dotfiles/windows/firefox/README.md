# Firefox on Windows 11 / Windows 11 下的 Firefox 播放优化

## 中文

在 Firefox 162.0.2 上，双屏从 60 Hz 和约 72 Hz 统一到 60 Hz，恢复部分网络首选项并把硬件解码队列设为 `20` 后，用户反馈 B 站加载和播放更流畅。多项设置同时变更，无法单独归因。已流畅的设备无需调整。

### 按症状测试

先记录每块屏幕的刷新率、各首选项的原值和是否为默认值。保留硬件加速，用同一屏幕、同一视频片段、相同清晰度、编码和弹幕设置建立基准。每次只改一项，复测后再继续。以下操作均为手动操作，不随环境初始化执行。

1. **滚动或画面运动不均匀**。在 Windows「设置 → 系统 → 显示 → 高级显示」中逐一选择显示器。若两屏均提供 60 Hz，可临时统一为 60 Hz，保持分辨率不变。若会牺牲高刷体验，可先用 `Win + P` 切到单屏对照。
2. **视频缓冲充足但画面跳帧**。在 `about:support` 检查硬件视频解码是否可用。在 `about:config` 搜索 `media.video-queue.hw-accel-size`。仅在该项存在、可修改且为整数时测试。若原值为 `3`，可先试 `10`，仍有掉帧再试本次使用的 `20`。完全退出并重启 Firefox 后复测。队列增大可能增加内存占用或延迟。
3. **打开页面或开始播放慢**。在 `about:config` 中逐项检查下表。仅对已自定义且不再需要的设置点击“重置”。有意限制预取的隐私或网络策略应保留。

| 首选项 / Preference | 恢复当前版本默认行为 / Reset to Firefox defaults |
| --- | --- |
| `network.dns.disablePrefetch` | DNS 预取 / DNS prefetch |
| `network.http.speculative-parallel-limit` | 推测性预连接 / Speculative connections |
| `network.prefetch-next` | 链接预取 / Link prefetch |

保留 `network.http.http3.enable` 和 `network.trr.mode` 的现值。无需改动代理、安装 `user.js` 或覆盖配置文件。

### 验证与回退

连续播放同一段视频 30 秒，分别观察起播等待、画面顿挫和滚动响应。若播放器提供统计信息，比较这段时间新增的掉帧数。再拖动进度条，检查恢复播放的速度。无改善、延迟增加或播放异常时，恢复原刷新率和投影模式，原先为默认的首选项点“重置”，原先自定义的填回记录值。Firefox 升级后可恢复默认队列复测。

## English

This optional manual guide records smoother Bilibili playback reported on Firefox 162.0.2 after several changes together. Their individual effects are unknown. Skip devices that already play smoothly.

Record display rates, projection mode, preference values and default/custom status. Keep hardware acceleration enabled. Test one change at a time on the same screen and clip with identical quality, codec and scrolling comments.

1. **Uneven motion.** Under Windows Settings → System → Display → Advanced display, try 60 Hz on both screens if offered. Keep resolution unchanged. For a single-screen comparison use `Win + P`.
2. **Dropped frames with enough buffered video.** Check hardware decoding in `about:support`. In `about:config`, only test an existing, editable integer `media.video-queue.hw-accel-size`. If starting at `3`, try `10`, then `20` if needed. Restart Firefox between tests. Larger queues may increase memory use or latency.
3. **Slow page loads or startup.** Reset only unwanted overrides in the table above, one at a time. Respect intentional prefetch restrictions. Keep HTTP/3, DNS over HTTPS and proxy settings unchanged.

Compare startup time, motion, scrolling and new dropped frames over the same 30 seconds, then test seeking. If performance regresses or stays the same, restore display settings and projection mode. Reset previously default preferences and re-enter saved custom values. Retest the default queue after browser upgrades.

## References / 参考

- [Mozilla Bug 2072367 – Bilibili live playback](https://bugzilla.mozilla.org/show_bug.cgi?id=2072367)
- [Mozilla Bug 2091783 – Windows hardware decoding and queue experiments](https://bugzilla.mozilla.org/show_bug.cgi?id=2091783)
