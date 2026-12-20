import reactLogo from '../assets/react.svg'
import rustLogo from '../assets/rust.svg'
import tauriLogo from '../assets/tauri.svg'

const choices = [
  {
    name: 'Rust',
    logo: rustLogo,
    role: '本体（検索・監査・MCP）',
    reason: '文書検索には、速さが要る。ほかの選択肢は、それだけで重い。流行りなのも、後押し。',
  },
  {
    name: 'Tauri',
    logo: tauriLogo,
    role: 'デスクトップアプリ',
    reason: 'せっかくの Rust なので、アプリも Rust で。画面から本体をそのまま呼べる。',
  },
  {
    name: 'React',
    logo: reactLogo,
    role: 'アプリの画面（TypeScript）',
    reason: 'Tauri なら、画面は Web の技術で作れる。',
  },
]

export function TechSlide() {
  return (
    <div className="slide">
      <h2>流行りの Rust を、使ってみた。</h2>
      <ul className="techs">
        {choices.map(({ name, logo, role, reason }) => (
          <li key={name}>
            {/* 名前がすぐ下にあるので、ロゴは読み上げない */}
            <img src={logo} alt="" />
            <h3>{name}</h3>
            <p className="tech-role">{role}</p>
            <p>{reason}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
