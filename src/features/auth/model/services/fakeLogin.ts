import { createAsyncThunk } from "@reduxjs/toolkit"

interface FakeLoginArgs {
  email: string
  password: string
}

interface FakeLoginResult {
  email: string
  name: string
}

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

export const fakeLogin = createAsyncThunk<FakeLoginResult, FakeLoginArgs, { rejectValue: string }>(
  "auth/fakeLogin",
  async ({ email, password }, { rejectWithValue }) => {
    await wait(600)
    const normalizedEmail = email.trim().toLowerCase()
    const normalizedPassword = password.trim()

    if (!normalizedEmail || !normalizedEmail.includes("@")) {
      return rejectWithValue("Укажите корректный email")
    }

    if (normalizedPassword.length < 4) {
      return rejectWithValue("Пароль должен быть не короче 4 символов")
    }

    return {
      email: normalizedEmail,
      name: normalizedEmail.split("@")[0] ?? "Пользователь",
    }
  },
)
