import React from 'react'
import Div from '../Div'

export default function TextWidget({text}) {
  return (
    <Div className="cs-text_widget">
      <h2 className="cs-widget_title">Nexora</h2>
      <p>{text}</p>
    </Div>
  )
}
