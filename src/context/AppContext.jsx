import { createContext, useContext, useState, useEffect } from 'react'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [user, setUser] = useState(null)
  const [profile, setProfile] = useState(null)
  const [completedLessons, setCompletedLessons] = useState([])
  const [unlockedAchievements, setUnlockedAchievements] = useState([])

  // Load from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('lumina_user')
    const savedProfile = localStorage.getItem('lumina_profile')
    const savedCompleted = localStorage.getItem('lumina_completed')
    const savedAchievements = localStorage.getItem('lumina_achievements')

    if (savedUser) setUser(JSON.parse(savedUser))
    if (savedProfile) {
      setProfile(JSON.parse(savedProfile))
    } else {
      // Default initial mock profile
      const initial = {
        id: 'profile-1',
        full_name: 'Laura Martins',
        email: 'laura@escola.gov.br',
        guardian_email: 'responsavel.laura@email.com',
        role: 'student',
        total_points: 300,
        current_league: 'prata',
        grade_level: '8ano',
        school_name: 'ETEC José Miguel Soares',
        city: 'São Paulo',
        state: 'SP',
        access_type: 'gov',
      }
      setProfile(initial)
      localStorage.setItem('lumina_profile', JSON.stringify(initial))
    }
    if (savedCompleted) setCompletedLessons(JSON.parse(savedCompleted))
    if (savedAchievements) setUnlockedAchievements(JSON.parse(savedAchievements))
  }, [])

  const login = (userData, profileData) => {
    setUser(userData)
    setProfile(profileData)
    localStorage.setItem('lumina_user', JSON.stringify(userData))
    localStorage.setItem('lumina_profile', JSON.stringify(profileData))
  }

  const logout = () => {
    setUser(null)
    setProfile(null)
    localStorage.removeItem('lumina_user')
    localStorage.removeItem('lumina_profile')
  }

  const updateProfile = (updatedProfile) => {
    setProfile(updatedProfile)
    localStorage.setItem('lumina_profile', JSON.stringify(updatedProfile))
  }

  const completeLesson = (lessonId, points) => {
    if (completedLessons.includes(lessonId)) return

    const newCompleted = [...completedLessons, lessonId]
    setCompletedLessons(newCompleted)
    localStorage.setItem('lumina_completed', JSON.stringify(newCompleted))

    // Update points
    if (profile) {
      const newProfile = {
        ...profile,
        total_points: (profile.total_points || 0) + points,
      }
      updateProfile(newProfile)
    }
  }

  const unlockAchievement = (achievementId) => {
    if (unlockedAchievements.includes(achievementId)) return

    const newUnlocked = [...unlockedAchievements, achievementId]
    setUnlockedAchievements(newUnlocked)
    localStorage.setItem('lumina_achievements', JSON.stringify(newUnlocked))
  }

  return (
    <AppContext.Provider
      value={{
        user,
        profile,
        setProfile: updateProfile,
        completedLessons,
        unlockedAchievements,
        login,
        logout,
        completeLesson,
        unlockAchievement,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
