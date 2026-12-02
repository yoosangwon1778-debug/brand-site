import React from 'react'
import useInView from '../../hooks/useInView'

const FadeUp = ({ as: Tag = 'div', className = '', children, ...rest }) => {
  const [ref, inView] = useInView()
  return (
    <Tag ref={ref} className={`fadeUp${inView ? ' inView' : ''} ${className}`.trim()} {...rest}>
      {children}
    </Tag>
  )
}

export default FadeUp
