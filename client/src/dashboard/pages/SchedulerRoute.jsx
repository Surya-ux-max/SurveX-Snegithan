import { useOutletContext } from 'react-router-dom'
import { SchedulerView } from '../SchedulerView'

export function SchedulerRoute() {
  const {
    promptInput,
    setPromptInput,
    runAiFlow,
    processing,
    emotion,
    reactionReply,
    changeEmotion,
  } = useOutletContext()

  return (
    <SchedulerView
      inputValue={promptInput}
      onInputChange={setPromptInput}
      onSubmit={runAiFlow}
      busy={processing}
      emotion={emotion}
      reactionReply={reactionReply}
      onChangeEmotion={changeEmotion}
    />
  )
}
