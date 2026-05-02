import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { Camera, Save, X, Edit2, Star, Car, Phone, Mail, MapPin, Clock, Award } from 'lucide-react'

// ============================================
// DRIVER PROFILE COMPONENT
// ============================================

export function DriverProfile({ driver, onSave, isLoading = false }) {
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState({
    name: driver?.name || '',
    phone: driver?.phone || '',
    email: driver?.email || '',
    carModel: driver?.carModel || '',
    carColor: driver?.carColor || '',
    plateNumber: driver?.plateNumber || '',
    year: driver?.year || new Date().getFullYear(),
    languages: driver?.languages || ['Amharic', 'English'],
    bio: driver?.bio || '',
    profileImage: driver?.photo || null
  })
  
  const [tempImage, setTempImage] = useState(null)
  const fileInputRef = useRef(null)
  
  const languageOptions = ['Amharic', 'English', 'Oromo', 'Tigrinya', 'Somali', 'French', 'Arabic', 'German']
  
  const stats = [
    { label: 'Total Rides', value: driver?.totalRides?.toLocaleString() || '0', icon: <Car size={18} />, color: '#3b82f6' },
    { label: 'Rating', value: `⭐ ${driver?.rating || '0'}`, icon: <Star size={18} />, color: '#f59e0b' },
    { label: 'Total Earnings', value: `ETB ${(driver?.earnings?.lifetime || 0).toLocaleString()}`, icon: <Award size={18} />, color: '#10b981' },
    { label: 'Member Since', value: driver?.joinedDate || '2024', icon: <Clock size={18} />, color: '#8b5cf6' }
  ]

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleLanguageToggle = (lang) => {
    if (formData.languages.includes(lang)) {
      setFormData(prev => ({
        ...prev,
        languages: prev.languages.filter(l => l !== lang)
      }))
    } else {
      setFormData(prev => ({
        ...prev,
        languages: [...prev.languages, lang]
      }))
    }
  }

  const handleImageUpload = (e) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setTempImage(reader.result)
        setFormData(prev => ({ ...prev, profileImage: reader.result }))
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSave = () => {
    onSave(formData)
    setIsEditing(false)
  }

  const handleCancel = () => {
    setFormData({
      name: driver?.name || '',
      phone: driver?.phone || '',
      email: driver?.email || '',
      carModel: driver?.carModel || '',
      carColor: driver?.carColor || '',
      plateNumber: driver?.plateNumber || '',
      year: driver?.year || new Date().getFullYear(),
      languages: driver?.languages || ['Amharic', 'English'],
      bio: driver?.bio || '',
      profileImage: driver?.photo || null
    })
    setTempImage(null)
    setIsEditing(false)
  }

  if (!driver) {
    return (
      <div style={{ textAlign: 'center', padding: '40px', color: '#9ca3af' }}>
        <Car size={48} strokeWidth={1} />
        <p>Loading profile...</p>
      </div>
    )
  }

  return (
    <div style={{ backgroundColor: '#1a1a23', borderRadius: '24px', padding: '24px' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <div>
          <h2 style={{ fontSize: '20px', fontWeight: 'bold' }}>Driver Profile</h2>
          <p style={{ fontSize: '13px', color: '#9ca3af' }}>Manage your account information</p>
        </div>
        {!isEditing ? (
          <button
            onClick={() => setIsEditing(true)}
            style={{
              padding: '10px 20px',
              backgroundColor: '#f57d14',
              border: 'none',
              borderRadius: '12px',
              color: 'black',
              fontWeight: 'bold',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            <Edit2 size={16} />
            Edit Profile
          </button>
        ) : (
          <div style={{ display: 'flex', gap: '12px' }}>
            <button
              onClick={handleCancel}
              style={{
                padding: '10px 20px',
                backgroundColor: '#2a2a35',
                border: 'none',
                borderRadius: '12px',
                color: 'white',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}
            >
              <X size={16} />
              Cancel
            </button>
            <button
              onClick={handleSave}
              disabled={isLoading}
              style={{
                padding: '10px 20px',
                backgroundColor: '#10b981',
                border: 'none',
                borderRadius: '12px',
                color: 'white',
                fontWeight: 'bold',
                cursor: isLoading ? 'not-allowed' : 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                opacity: isLoading ? 0.6 : 1
              }}
            >
              <Save size={16} />
              {isLoading ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        )}
      </div>

      {/* Profile Image Section */}
      <div style={{ textAlign: 'center', marginBottom: '24px' }}>
        <div style={{ position: 'relative', display: 'inline-block' }}>
          <img
            src={tempImage || formData.profileImage || driver.photo}
            alt={driver.name}
            style={{
              width: '120px',
              height: '120px',
              borderRadius: '60px',
              objectFit: 'cover',
              border: '3px solid #f57d14'
            }}
          />
          {isEditing && (
            <>
              <button
                onClick={() => fileInputRef.current?.click()}
                style={{
                  position: 'absolute',
                  bottom: '0',
                  right: '0',
                  width: '36px',
                  height: '36px',
                  borderRadius: '18px',
                  backgroundColor: '#f57d14',
                  border: 'none',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <Camera size={18} color="black" />
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                style={{ display: 'none' }}
              />
            </>
          )}
        </div>
        {!isEditing && (
          <div style={{ marginTop: '12px' }}>
            <h3 style={{ fontSize: '18px', fontWeight: 'bold' }}>{driver.name}</h3>
            <p style={{ fontSize: '13px', color: '#9ca3af' }}>⭐ {driver.rating} • {driver.totalRides} rides</p>
          </div>
        )}
      </div>

      {/* Stats Grid */}
      {!isEditing && (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: '12px',
          marginBottom: '24px'
        }}>
          {stats.map((stat, index) => (
            <div key={index} style={{
              backgroundColor: '#0a0a0f',
              borderRadius: '12px',
              padding: '12px',
              textAlign: 'center'
            }}>
              <div style={{ color: stat.color, marginBottom: '4px' }}>{stat.icon}</div>
              <div style={{ fontSize: '18px', fontWeight: 'bold', color: stat.color }}>{stat.value}</div>
              <div style={{ fontSize: '11px', color: '#9ca3af' }}>{stat.label}</div>
            </div>
          ))}
        </div>
      )}

      {/* Profile Form */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {/* Name */}
        <div>
          <label style={{ fontSize: '13px', color: '#9ca3af', marginBottom: '8px', display: 'block' }}>
            Full Name
          </label>
          {isEditing ? (
            <input
              type="text"
              value={formData.name}
              onChange={(e) => handleChange('name', e.target.value)}
              style={{
                width: '100%',
                padding: '12px',
                backgroundColor: '#0a0a0f',
                border: '1px solid #2a2a35',
                borderRadius: '12px',
                color: 'white',
                fontSize: '14px'
              }}
            />
          ) : (
            <div style={{ padding: '12px', backgroundColor: '#0a0a0f', borderRadius: '12px' }}>
              {formData.name}
            </div>
          )}
        </div>

        {/* Phone & Email */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <div>
            <label style={{ fontSize: '13px', color: '#9ca3af', marginBottom: '8px', display: 'block' }}>
              <Phone size={14} style={{ display: 'inline', marginRight: '4px' }} />
              Phone Number
            </label>
            {isEditing ? (
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => handleChange('phone', e.target.value)}
                style={{
                  width: '100%',
                  padding: '12px',
                  backgroundColor: '#0a0a0f',
                  border: '1px solid #2a2a35',
                  borderRadius: '12px',
                  color: 'white',
                  fontSize: '14px'
                }}
              />
            ) : (
              <div style={{ padding: '12px', backgroundColor: '#0a0a0f', borderRadius: '12px' }}>
                {formData.phone || 'Not provided'}
              </div>
            )}
          </div>
          <div>
            <label style={{ fontSize: '13px', color: '#9ca3af', marginBottom: '8px', display: 'block' }}>
              <Mail size={14} style={{ display: 'inline', marginRight: '4px' }} />
              Email
            </label>
            {isEditing ? (
              <input
                type="email"
                value={formData.email}
                onChange={(e) => handleChange('email', e.target.value)}
                style={{
                  width: '100%',
                  padding: '12px',
                  backgroundColor: '#0a0a0f',
                  border: '1px solid #2a2a35',
                  borderRadius: '12px',
                  color: 'white',
                  fontSize: '14px'
                }}
              />
            ) : (
              <div style={{ padding: '12px', backgroundColor: '#0a0a0f', borderRadius: '12px' }}>
                {formData.email}
              </div>
            )}
          </div>
        </div>

        {/* Vehicle Information */}
        <div>
          <label style={{ fontSize: '13px', color: '#9ca3af', marginBottom: '8px', display: 'block' }}>
            <Car size={14} style={{ display: 'inline', marginRight: '4px' }} />
            Vehicle Information
          </label>
          {isEditing ? (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <input
                type="text"
                placeholder="Car Model"
                value={formData.carModel}
                onChange={(e) => handleChange('carModel', e.target.value)}
                style={{
                  padding: '12px',
                  backgroundColor: '#0a0a0f',
                  border: '1px solid #2a2a35',
                  borderRadius: '12px',
                  color: 'white',
                  fontSize: '14px'
                }}
              />
              <input
                type="text"
                placeholder="Color"
                value={formData.carColor}
                onChange={(e) => handleChange('carColor', e.target.value)}
                style={{
                  padding: '12px',
                  backgroundColor: '#0a0a0f',
                  border: '1px solid #2a2a35',
                  borderRadius: '12px',
                  color: 'white',
                  fontSize: '14px'
                }}
              />
              <input
                type="text"
                placeholder="Plate Number"
                value={formData.plateNumber}
                onChange={(e) => handleChange('plateNumber', e.target.value)}
                style={{
                  padding: '12px',
                  backgroundColor: '#0a0a0f',
                  border: '1px solid #2a2a35',
                  borderRadius: '12px',
                  color: 'white',
                  fontSize: '14px'
                }}
              />
              <input
                type="number"
                placeholder="Year"
                value={formData.year}
                onChange={(e) => handleChange('year', e.target.value)}
                style={{
                  padding: '12px',
                  backgroundColor: '#0a0a0f',
                  border: '1px solid #2a2a35',
                  borderRadius: '12px',
                  color: 'white',
                  fontSize: '14px'
                }}
              />
            </div>
          ) : (
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '8px',
              padding: '12px',
              backgroundColor: '#0a0a0f',
              borderRadius: '12px'
            }}>
              <div><span style={{ color: '#9ca3af' }}>Model:</span> {formData.carModel}</div>
              <div><span style={{ color: '#9ca3af' }}>Color:</span> {formData.carColor}</div>
              <div><span style={{ color: '#9ca3af' }}>Plate:</span> {formData.plateNumber}</div>
              <div><span style={{ color: '#9ca3af' }}>Year:</span> {formData.year}</div>
            </div>
          )}
        </div>

        {/* Languages */}
        <div>
          <label style={{ fontSize: '13px', color: '#9ca3af', marginBottom: '8px', display: 'block' }}>
            Languages Spoken
          </label>
          {isEditing ? (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {languageOptions.map(lang => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => handleLanguageToggle(lang)}
                  style={{
                    padding: '8px 16px',
                    backgroundColor: formData.languages.includes(lang) ? '#f57d14' : '#0a0a0f',
                    border: formData.languages.includes(lang) ? 'none' : '1px solid #2a2a35',
                    borderRadius: '40px',
                    color: formData.languages.includes(lang) ? 'black' : 'white',
                    cursor: 'pointer',
                    fontSize: '13px'
                  }}
                >
                  {lang}
                </button>
              ))}
            </div>
          ) : (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {formData.languages.map(lang => (
                <span key={lang} style={{
                  padding: '6px 12px',
                  backgroundColor: '#0a0a0f',
                  border: '1px solid #2a2a35',
                  borderRadius: '20px',
                  fontSize: '13px'
                }}>
                  {lang}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Bio */}
        <div>
          <label style={{ fontSize: '13px', color: '#9ca3af', marginBottom: '8px', display: 'block' }}>
            Bio / About
          </label>
          {isEditing ? (
            <textarea
              value={formData.bio}
              onChange={(e) => handleChange('bio', e.target.value)}
              placeholder="Tell riders about yourself..."
              rows={4}
              style={{
                width: '100%',
                padding: '12px',
                backgroundColor: '#0a0a0f',
                border: '1px solid #2a2a35',
                borderRadius: '12px',
                color: 'white',
                fontSize: '14px',
                resize: 'vertical'
              }}
            />
          ) : (
            <div style={{
              padding: '12px',
              backgroundColor: '#0a0a0f',
              borderRadius: '12px',
              lineHeight: 1.5
            }}>
              {formData.bio || 'No bio provided yet.'}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default DriverProfile