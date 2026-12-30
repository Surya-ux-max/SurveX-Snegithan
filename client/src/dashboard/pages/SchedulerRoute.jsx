import { useOutletContext } from 'react-router-dom'
import { SchedulerView } from '../SchedulerView'

export function SchedulerRoute() {
  const { promptInput, setPromptInput, runAiFlow, processing, events } =
    useOutletContext()

  return (
    <SchedulerView
      inputValue={promptInput}
      onInputChange={setPromptInput}
      onSubmit={runAiFlow}
      busy={processing}
      events={events}
    />
  )
}
