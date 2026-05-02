import { useState } from 'react'
import { motion } from 'framer-motion'

// ============================================
// AVATAR SIZES
// ============================================

const avatarSizes = {
  xs: { size: 24, fontSize: 10 },
  sm: { size: 32, fontSize: 12 },
  md: { size: 40, fontSize: 14 },
  lg: { size: 48, fontSize: 16 },
  xl: { size: 64, fontSize: 20 },
  xxl: { size: 96, fontSize: 28 },
  xxxl: { size: 128, fontSize: 36 }
}

// ============================================
// AVATAR COLORS
// ============================================

const avatarColors = [
  '#f57d14', '#10b981', '#3b82f6', '#ef4444', '#8b5cf6',
  '#ec4899', '#14b8a6', '#f59e0b', '#6366f1', '#06b6d4'
]

// ============================================
// MAIN AVATAR COMPONENT
// ============================================

export function Avatar({
  src,
  name,
  size = 'md',
  shape = 'circle',
  bordered = false,
  borderColor = '#f57d14',
  status = null,
  onClick,
  className = '',
  style = {}
}) {
  const [imageError, setImageError] = useState(false)
  const [isHovered, setIsHovered] = useState(false)

  const getInitials = () => {
    if (!name) return '?'
    return name
      .split(' ')
      .map(word => word[0])
      .slice(0, 2)
      .join('')
      .toUpperCase()
  }

  const getBackgroundColor = () => {
    if (!name) return avatarColors[0]
    const index = name.charCodeAt(0) % avatarColors.length
    return avatarColors[index]
  }

  const sizes = avatarSizes[size]
  const borderRadius = shape === 'circle' ? '50%' : shape === 'rounded' ? '12px' : '8px'
  const backgroundColor = getBackgroundColor()

  const statusColors = {
    online: { color: '#10b981', size: sizes.size / 4 },
    offline: { color: '#6b7280', size: sizes.size / 4 },
    busy: { color: '#ef4444', size: sizes.size / 4 },
    away: { color: '#f59e0b', size: sizes.size / 4 }
  }

  const statusPosition = {
    position: 'absolute',
    bottom: '2px',
    right: '2px',
    width: statusColors[status].size,
    height: statusColors[status].size,
    backgroundColor: statusColors[status].color,
    borderRadius: '50%',
    border: `2px solid #0a0a0f`
  }

  return (
    <motion.div
      whileHover={onClick ? { scale: 1.05 } : undefined}
      whileTap={onClick ? { scale: 0.95 } : undefined}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      style={{
        position: 'relative',
        display: 'inline-block',
        cursor: onClick ? 'pointer' : 'default',
        ...style
      }}
      className={className}
    >
      <div
        onClick={onClick}
        style={{
          width: sizes.size,
          height: sizes.size,
          borderRadius,
          backgroundColor: !src || imageError ? backgroundColor : 'transparent',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
          transition: 'all 0.2s ease',
          border: bordered ? `2px solid ${borderColor}` : 'none',
          boxShadow: isHovered ? '0 0 0 4px rgba(245,125,20,0.2)' : 'none'
        }}
      >
        {src && !imageError ? (
          <img
            src={src}
            alt={name}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover'
            }}
            onError={() => setImageError(true)}
          />
        ) : (
          <span style={{
            fontSize: sizes.fontSize,
            fontWeight: 'bold',
            color: 'white'
          }}>
            {getInitials()}
          </span>
        )}
      </div>
      
      {status && statusColors[status] && <div style={statusPosition} />}
    </motion.div>
  )
}

// ============================================
// AVATAR GROUP
// ============================================

export function AvatarGroup({ avatars, max = 4, size = 'md', shape = 'circle', onClickAvatar }) {
  const visibleAvatars = avatars.slice(0, max)
  const remainingCount = avatars.length - max

  return (
    <div style={{ display: 'flex', alignItems: 'center' }}>
      {visibleAvatars.map((avatar, index) => (
        <div
          key={index}
          style={{
            marginLeft: index > 0 ? '-8px' : 0,
            zIndex: avatars.length - index
          }}
        >
          <Avatar
            src={avatar.src}
            name={avatar.name}
            size={size}
            shape={shape}
            bordered
            borderColor="#0a0a0f"
            onClick={() => onClickAvatar?.(avatar)}
          />
        </div>
      ))}
      {remainingCount > 0 && (
        <div style={{ marginLeft: '-8px' }}>
          <Avatar
            name={`+${remainingCount}`}
            size={size}
            shape={shape}
            bordered
            borderColor="#0a0a0f"
            style={{ backgroundColor: '#2a2a35' }}
          />
        </div>
      )}
    </div>
  )
}

// ============================================
// AVATAR WITH NAME
// ============================================

export function AvatarWithName({ src, name, role, size = 'md', direction = 'horizontal', showStatus = false }) {
  const isHorizontal = direction === 'horizontal'

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      flexDirection: isHorizontal ? 'row' : 'column',
      textAlign: isHorizontal ? 'left' : 'center'
    }}>
      <Avatar src={src} name={name} size={size} status={showStatus ? 'online' : null} />
      <div>
        <div style={{ fontWeight: 'bold', fontSize: '14px' }}>{name}</div>
        {role && <div style={{ fontSize: '12px', color: '#9ca3af' }}>{role}</div>}
      </div>
    </div>
  )
}

// ============================================
// AVATAR SELECTOR
// ============================================

export function AvatarSelector({ value, onChange, options = [] }) {
  const defaultOptions = [
    'https://randomuser.me/api/portraits/men/1.jpg',
    'https://randomuser.me/api/portraits/women/2.jpg',
    'https://randomuser.me/api/portraits/men/3.jpg',
    'https://randomuser.me/api/portraits/women/4.jpg',
    'https://randomuser.me/api/portraits/men/5.jpg',
    'https://randomuser.me/api/portraits/women/6.jpg'
  ]

  const avatarOptions = options.length > 0 ? options : defaultOptions

  return (
    <div>
      <div style={{ textAlign: 'center', marginBottom: '20px' }}>
        <Avatar src={value} size="xl" />
      </div>
      <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
        {avatarOptions.map((url, index) => (
          <div
            key={index}
            onClick={() => onChange(url)}
            style={{
              cursor: 'pointer',
              opacity: value === url ? 1 : 0.6,
              transition: 'all 0.2s',
              border: value === url ? '2px solid #f57d14' : 'none',
              borderRadius: '50%',
              padding: '2px'
            }}
          >
            <Avatar src={url} size="md" />
          </div>
        ))}
      </div>
    </div>
  )
}

// ============================================
// UPLOAD AVATAR
// ============================================

export function UploadAvatar({ src, name, onUpload, isUploading = false }) {
  const fileInputRef = React.useRef(null)

  const handleClick = () => {
    fileInputRef.current?.click()
  }

  const handleFileChange = (e) => {
    const file = e.target.files[0]
    if (file && onUpload) {
      onUpload(file)
    }
  }

  return (
    <div style={{ position: 'relative', display: 'inline-block' }}>
      <Avatar src={src} name={name} size="xl" />
      <button
        onClick={handleClick}
        disabled={isUploading}
        style={{
          position: 'absolute',
          bottom: '0',
          right: '0',
          backgroundColor: '#f57d14',
          border: 'none',
          borderRadius: '50%',
          width: '32px',
          height: '32px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: isUploading ? 'not-allowed' : 'pointer',
          fontSize: '16px'
        }}
      >
        {isUploading ? '⏳' : '📷'}
      </button>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        style={{ display: 'none' }}
      />
    </div>
  )
}

export default Avatar