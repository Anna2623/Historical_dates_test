import './styles/index.scss'
import { TimelinePage } from "pages/TimeLine/ui/TimelinePage";
import { ThemeToggle } from 'widgets/ThemeToggle';

function App() {
  return (
    <div className="app">
      <div style={{display: 'flex', justifyContent: 'flex-end', padding: '12px 18px'}}>
        <ThemeToggle />
      </div>
      <TimelinePage/>
    </div>
  )
}

export default App
