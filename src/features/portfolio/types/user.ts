export type User = {
  firstName: string
  lastName: string
  displayName: string
  username: string
  gender: "male" | "female" | "non-binary"
  pronouns: string
  bio: string
  flipSentences?: string[]
  address?: string
  phoneNumber?: string
  website?: string
  about: string
  avatar: string
  ogImage: string
  namePronunciationUrl?: string
  keywords: string[]
}
