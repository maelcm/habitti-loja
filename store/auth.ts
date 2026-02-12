import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import bcrypt from 'bcryptjs'

export interface User {
  id: string
  email: string
  name: string
}

interface AuthState {
  users: Array<{
    id: string
    email: string
    name: string
    passwordHash: string
    provider?: 'credentials' | 'google'
  }>
  currentUser: User | null
  register: (email: string, password: string, name: string) => { success: boolean; error?: string }
  login: (email: string, password: string) => { success: boolean; error?: string }
  loginWithGoogle: (email: string, name: string) => { success: boolean; error?: string }
  logout: () => void
  isAuthenticated: () => boolean
}

const SALT_ROUNDS = 10

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      users: [],
      currentUser: null,

      register: (email, password, name) => {
        const normalizedEmail = email.trim().toLowerCase()
        const existing = get().users.find((u) => u.email === normalizedEmail)
        if (existing) {
          return { success: false, error: 'Este e-mail já está cadastrado' }
        }
        if (password.length < 6) {
          return { success: false, error: 'A senha deve ter pelo menos 6 caracteres' }
        }

        const passwordHash = bcrypt.hashSync(password, SALT_ROUNDS)
        const newUser = {
          id: crypto.randomUUID(),
          email: normalizedEmail,
          name: name.trim(),
          passwordHash,
          provider: 'credentials' as const,
        }

        set((state) => ({
          users: [...state.users, newUser],
          currentUser: { id: newUser.id, email: newUser.email, name: newUser.name },
        }))
        return { success: true }
      },

      login: (email, password) => {
        const normalizedEmail = email.trim().toLowerCase()
        const user = get().users.find((u) => u.email === normalizedEmail)
        if (!user) {
          return { success: false, error: 'E-mail ou senha inválidos' }
        }
        if (user.provider === 'google') {
          return { success: false, error: 'Use "Entrar com Google" para esta conta' }
        }
        if (!bcrypt.compareSync(password, user.passwordHash)) {
          return { success: false, error: 'E-mail ou senha inválidos' }
        }

        set({
          currentUser: { id: user.id, email: user.email, name: user.name },
        })
        return { success: true }
      },

      loginWithGoogle: (email, name) => {
        const normalizedEmail = email.trim().toLowerCase()
        const trimmedName = name?.trim() || normalizedEmail.split('@')[0]
        let user = get().users.find((u) => u.email === normalizedEmail)

        if (!user) {
          user = {
            id: crypto.randomUUID(),
            email: normalizedEmail,
            name: trimmedName,
            passwordHash: '',
            provider: 'google' as const,
          }
          set((state) => ({
            users: [...state.users, user!],
          }))
        }

        set({
          currentUser: { id: user.id, email: user.email, name: user.name },
        })
        return { success: true }
      },

      logout: () => set({ currentUser: null }),

      isAuthenticated: () => !!get().currentUser,
    }),
    {
      name: 'habitti-auth-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
)
