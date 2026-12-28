import { Capacitor } from '@capacitor/core'
import { useEffect, useState } from 'react'
import { NativeAppNav } from 'components/AppNav/nativePlugin'

// Presentation belongs to this device, not a game slot or cloud save.
export const NAVIGATION_STYLES = ['classic', 'liquidGlass']
export const NAVIGATION_STYLE_KEY = 'tens_navigation_style'
export const loadNavigationStyle = () => {
  try { return localStorage.getItem(NAVIGATION_STYLE_KEY) === 'liquidGlass' ? 'liquidGlass' : 'classic' }
  catch { return 'classic' }
}
export const saveNavigationStyle = style => {
  if (!NAVIGATION_STYLES.includes(style)) return
  try { localStorage.setItem(NAVIGATION_STYLE_KEY, style) } catch { /* device storage unavailable */ }
}

export const useNavigationStyle = () => {
  const ios = Capacitor.getPlatform() === 'ios'
  const [preferred, setPreferred] = useState(loadNavigationStyle)
  const [supported, setSupported] = useState(false)
  useEffect(() => {
    if (!ios || !Capacitor.isPluginAvailable('NativeAppNav')) return
    let disposed = false
    // Ask the actual UIKit bridge, not an OS/UA guess. An old binary or failed
    // probe stays on Classic; no synthetic glass surface.
    Promise.resolve().then(() => NativeAppNav.getCapabilities()).then(result => {
      if (!disposed) setSupported(result?.liquidGlass === true)
    }).catch(() => {})
    return () => { disposed = true }
  }, [ios])
  const style = ios && supported ? preferred : 'classic'
  const changeStyle = next => {
    if (!ios || !NAVIGATION_STYLES.includes(next) || (next === 'liquidGlass' && !supported)) return
    saveNavigationStyle(next)
    setPreferred(next)
  }
  return { ios, supported, style, changeStyle }
}
