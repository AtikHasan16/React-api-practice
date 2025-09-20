import { use, useState } from "react";
import Company from "./Components/company";

export default function BigTech({ companyDataPromise }) {
  const companyData = use(companyDataPromise);

  // console.log(companyData);

  const [favorite, setFavorite] = useState([]);

  const addFavorite = (company) => {
    const favTitle = [...favorite, company];
    setFavorite(favTitle);
  };

  return (
    <>
      <h1>Big Tech Companies </h1>
      <h2>Favorites : {favorite.length}</h2>
      <div className="big-tech">
        {companyData.map((company) => {
          return (
            <Company
              key={company.id}
              company={company}
              addFavorite={addFavorite}
            ></Company>
          );
        })}
      </div>
    </>
  );
}
