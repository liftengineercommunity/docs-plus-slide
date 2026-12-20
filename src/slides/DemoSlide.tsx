import { Demo } from '../demo/Demo'

export function DemoSlide() {
  return (
    <div className="slide slide-demo">
      <div className="demo-intro">
        <h2>触ってみる。</h2>
        <p className="note">操作を縮めた再現です。実際の画面は見るだけで、判断は各自の AI クライアントで行います。</p>
      </div>
      <Demo />
    </div>
  )
}
