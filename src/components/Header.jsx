/**
 * Header Component
 * Displays the application title, subtitle, and current date.
 * Receives no props — purely presentational.
 */
function Header() {
  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <header className="header">
      <h1 className="header-title">To-Do List</h1>
      <p className="header-subtitle">Stay organized, stay productive</p>
      <p className="header-date">{today}</p>
    </header>
  );
}

export default Header;
