import React from 'react'
import styles from './NoticeBar.module.css'

// 화면 아래 고정 띠 (지우지 않기)
const NoticeBar = ({ text }) => {
  return <p className={styles.notice}>{text}</p>
}

export default NoticeBar
