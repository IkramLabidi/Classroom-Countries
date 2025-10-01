import { Routes, Route } from "react-router";
//  import { StreamPage } from "./pages/stream";
//  import { ClassWorkPage } from "./pages/classwork";
//  import { PeoplePage } from "./pages/people";
//  import { GradesPage } from "./pages/gradges";
 import { ClassroomLayout } from "./layouts/classroom";
//  import { TodoApp } from "./pages/todo-app";
import { CountriesPage } from "./pages/countries";
import { CountryDetailsPage } from "./pages/country-details";
import { FavoriteCountriesPage } from "./pages/favorite-countries";

function App() {
  return (
    <Routes>
        {/* <Route element={<ClassroomLayout />}>
        <Route path="/" element={<StreamPage />} />
        <Route path="/classwork" element={<ClassWorkPage />} />
        <Route path="/people" element={<PeoplePage />} />
        <Route path="/grades" element={<GradesPage />} />
      </Route> */} */
      {/* <Route path="/todo" element={<TodoApp />} /> */}
      <Route path="/" element={<CountriesPage />} />
      <Route path="/countries/:countryName" element={<CountryDetailsPage />} /> 
      <Route path="/favorite-countries" element={<FavoriteCountriesPage />} />
    </Routes>
  );
}

export default App;
