import React from 'react'
import styles from './NoticeBar.module.css'

const NoticeBar = ({ text }) => {
  return <p className={styles.notice}>{text}</p>
}

export default NoticeBar
