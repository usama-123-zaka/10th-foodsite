import React from "react";
import Layout from "../../component/layout/layout";
import  "../../styles/HomeStyle.css"
import Section1 from "./section1.jsx";
import Section2 from "./section2.jsx";

function Home() {
  return (
    <Layout>
      <Section1 />
      <section2/>
    </Layout>
  );
}

export default Home;