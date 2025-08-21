import { useForm } from 'react-hook-form'

type FormData = {
  login: string
  password: string
}

const LoginForm = () => {
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({ mode: 'onChange' })

  const onSubmit = (data: FormData) => {
    console.log(data)
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="form-group">
        <label htmlFor="login">Login</label>
        <input
          type="text"
          id="login"
          placeholder="Enter your login"
          {...register('login', {
            required: 'Login is required',
            minLength: { value: 10, message: 'Login must be at least 3 characters long' },
            maxLength: { value: 30, message: 'Login must be at most 30 characters long' }
          })}
        />

        {errors.login && <div className="error">{errors.login.message}</div>}
      </div>

      <div className="form-group">
        <label htmlFor="password">Password</label>
        <input
          type="password"
          id="password"
          placeholder="Enter your password"
          {...register('password', {
            required: 'password is required',
            minLength: { value: 5, message: 'Password must be at least 5 characters long' },
            maxLength: { value: 20, message: 'Password must be at most 20 characters long' }
          })}
        />
        {errors.password && <div className="error">{errors.password.message}</div>}
      </div>

      <button type="submit" >Login</button>
    </form>
  )
}

export default LoginForm