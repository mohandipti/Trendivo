function DashboardPage() {
  const generateKeywords = () => {
    window.alert('Keyword generation will be connected next.')
  }

  return (
    <>
      <nav aria-label="Main navigation">
        <div className="nav-inner">
          <a className="nav-logo" href="/">
            <div className="nav-logo-mark" aria-hidden="true">
              T
            </div>
            <div className="nav-logo-name">
              trend<span>ivo</span>
            </div>
          </a>
          <a className="nav-link" href="/signin.html">
            Sign out
          </a>
        </div>
      </nav>

      <main className="dashboard-main">
        <section className="dashboard-shell" aria-labelledby="dashboard-title">
          <div>
            <div className="eyebrow">Workspace</div>
            <h1 id="dashboard-title">Trendivo</h1>
            <p className="intro">
              Generate keyword opportunities from live market signals and prepare them for action.
            </p>
          </div>
          <button className="primary-action" type="button" onClick={generateKeywords}>
            Generate keywords
          </button>
        </section>
      </main>
    </>
  )
}

export default DashboardPage
