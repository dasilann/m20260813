import { model }            from './ai'
import { useState }         from 'react'
import type { RootState }   from "../store/store";
import { useDispatch,
        useSelector }       from "react-redux";
import { setPrompt }        from "../slices/aiSlice";
import styles               from './aiClient.module.css'

function AskGemini() {
  const [answer, setAnswer] = useState('')
  const dispatch = useDispatch()
  const prompt = useSelector((state: RootState) => state.ai.prompt)
  
  async function handleAsk() {
    const prompt = (document.getElementById('prompt') as HTMLInputElement | null)?.value || ''
    const result = await model.generateContent(prompt)
    const response = result.response
    const text = response.text()
    setAnswer(text)
  }
  /*
  <input
        type="text"
        id="prompt1"
        value={prompt}
        onChange={(e) => dispatch(setPrompt(e.target.value))}
       />
  */
  return (
    <>
    <div>
                                  
      <textarea className={styles.prompttexterea}
      id="prompt" name="prompt"
        value={prompt}
        onChange={(e) => dispatch(setPrompt(e.target.value))}
      >
      </textarea>
    </div>

    <div style={{ marginTop: "10px" }}>
      <button onClick={handleAsk}>Ask Gemini</button>
     {/* <p>{answer}</p> */}
  </div>

  <div style={{ marginTop: "10px" }}>
      <textarea className={styles.answertextarea}
      id="answer" name="answer"
      value={answer}
     >
     </textarea>

    </div>
    </>
  )
}
export default AskGemini

