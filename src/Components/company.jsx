export default function Company({ company, addFavorite }) {
  return (
    <>
      <div className="company-card">
        <img src={company.logo_url} alt="" />
        <h1>{company.name}</h1>
        <h2>Founded: {company.founded_year}</h2>
        <button onClick={() => addFavorite(company)}>Add Favorite</button>
      </div>
    </>
  );
}
