//import logo from './logo.svg';
//import './App.css';
//import React from 'react';
//import { Component } from 'react';
//import ListeTaches from "./ListeTaches";

//class App extends Component{
  //constructor(props){
    //this.state = {
      //taches : [
        //{ id: 1, nom: "Réviser le cours React", terminee: false},
        //{ id: 2, nom: "Réviser DataBase", terminee: false},
        //{ id: 3, nom: "Réviser Conception UI/UX", terminee: true}
      //],
      //afficher: true
    //};
  //}
  //const ajouterTache = (nom) => {
    //const nouvelleTache = {
      //id: Date.now(),
      //nom: nom,
      //terminee: false
    //};
    //setTaches([...taches, nouvelleTache]);
  //};
  //render(){
    //return (
      //<div>
        //<h1>Liste des tâches</h1>
        //<ListeTaches taches={taches} />
      //</div>
    //)
  //}
//}

//export default App;
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import NavBar from './NavBar';
import Home from './Home';
import About from './About';
import Articles from './Articles';
import ArticleDetail from './ArticleDetail';
import NotFound from './NotFound';

function App() {
  return (
    <div>
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/articles" element={<Articles />}>
        <Route path=":id" element={<ArticleDetail />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

export default App;