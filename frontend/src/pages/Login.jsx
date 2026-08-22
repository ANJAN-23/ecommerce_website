import { useState } from 'react'
import { Link } from 'react-router-dom'
import { user_login } from '../services/api.js'
import { ArrowRight, ArrowLeft, Eye, EyeOff } from 'lucide-react'
import "./login.css"
function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const result = await user_login(email, password)
      const data = await result.json()

      if (!result.ok) {
        throw new Error(data.message || 'Login failed')
      }

      console.log('login success', data)

    } catch (err) {
      console.log('login failed', err)
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-page">

      {/* LEFT IMAGE SECTION */}
      <div className="auth-image">

        <img
          src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=90"
          alt="Urbanova fashion"
        />

        <div className="auth-image-overlay"></div>

        <div className="brand-top">
          URBANOVA
        </div>

        <div className="auth-image-content">
          <p className="collection-label">
            THE NEW COLLECTION
          </p>

          <h1>
            STYLE
            <br />
            THAT
            <br />
            SPEAKS.
          </h1>

          <div className="image-line"></div>

          <p className="image-description">
            Modern essentials designed
            <br />
            for every version of you.
          </p>
        </div>

        <div className="image-footer">
          <span>EST. 2026</span>
          <span>MODERN ESSENTIALS</span>
        </div>

      </div>

      {/* RIGHT LOGIN SECTION */}
      <div className="auth-content">

        <Link to="/" className="back-home">
          <ArrowLeft size={17} />
          <span>BACK TO HOME</span>
        </Link>

        <div className="auth-form-wrapper">

          <div className="auth-heading">
            <span className="heading-small">
              WELCOME BACK
            </span>

            <h2>
              SIGN IN
            </h2>

            <p>
              Sign in to continue your Urbanova journey.
            </p>
          </div>

          {error && (
            <div className="auth-error">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>

            <div className="form-group">

              <label htmlFor="email">
                EMAIL ADDRESS
              </label>

              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
              />

            </div>

            <div className="form-group">

              <div className="password-label">

                <label htmlFor="password">
                  PASSWORD
                </label>

                <button
                  type="button"
                  className="forgot-password"
                >
                  FORGOT PASSWORD?
                </button>

              </div>

              <div className="password-input">

                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label="Toggle password visibility"
                >
                  {showPassword
                    ? <EyeOff size={18} />
                    : <Eye size={18} />
                  }
                </button>

              </div>

            </div>

            <button
              type="submit"
              className="auth-submit"
              disabled={loading}
            >
              <span>
                {loading ? 'SIGNING IN...' : 'SIGN IN'}
              </span>

              {!loading && <ArrowRight size={18} />}
            </button>

          </form>

          <div className="auth-divider">
            <span>OR</span>
          </div>

          <div className="register-prompt">

            <p>
              DON'T HAVE AN ACCOUNT?
            </p>

            <Link to="/register">
              CREATE ACCOUNT
              <ArrowRight size={15} />
            </Link>

          </div>

        </div>

        <div className="auth-footer">
          <span>© 2026 URBANOVA</span>
          <span>PRIVACY</span>
          <span>TERMS</span>
        </div>

      </div>

    </div>
  )
}

export default Login