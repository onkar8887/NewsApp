import React, { Component } from "react";
import NewsItem from "./NewsItem";
// import Spinner from "./Spinner";
import PropTypes from 'prop-types';
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export class News extends Component {

static defaultProps = {
        country:'us',
        pageSize: 6,
        category:'general',
    };

static propTypes = {
        country: PropTypes.string,
        pageSize: PropTypes.number,
        category : PropTypes.string,
    };
    
//    capitalizeFirstLetter=(string) =>{
//     return String(string).charAt(0).toUpperCase() + String(string).slice(1);
// }

constructor(props){
  super(props);
  this.state={
    articles:[],
    loading:false,
    page:1
  }
  document.title=`${(this.props.category)}- NewsMonkey`;
}
// async updateNews (){
//   const url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=b47a716867bd49da90f123de18e2391e&page=${this.state.page}&pageSize=${this.props.pageSize}`;
//   this.setState({ loading: true });
//   let data = await fetch(url);
//   let parsedData = await data.json();
//   console.log(parsedData);
//   this.setState({
//     page: this.state.page - 1,
//     articles: parsedData.articles, loading: false
//   });
// }

async componentDidMount() {
  console.log("cdm");
  this.setState({ loading: true });
  try {
    let url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=b47a716867bd49da90f123de18e2391e&page=${this.state.page}&pageSize=${this.props.pageSize}`;
    let data = await fetch(url);
    let parsedData = await data.json();
    console.log(parsedData);
    if (parsedData.status === 'ok') {
      this.setState({ articles: parsedData.articles, totalResults: parsedData.totalResults, loading: false });
    } else {
      // Fallback to sample data if API fails
      console.log("API failed, using sample data");
      const sampleData = require('../sampleOutput.json');
      this.setState({ articles: sampleData.articles, totalResults: sampleData.totalResults, loading: false });
    }
  } catch (error) {
    console.log("Error fetching news:", error);
    // Fallback to sample data
    const sampleData = require('../sampleOutput.json');
    this.setState({ articles: sampleData.articles, totalResults: sampleData.totalResults, loading: false });
  }
}
 
handlePrevClick=async()=>{
console.log("previous")
 let url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=b47a716867bd49da90f123de18e2391e&page=${this.state.page - 1}&pageSize=${this.props.pageSize}`;
  this.setState({ loading: true });
  let data = await fetch(url);
  let parsedData = await data.json();
  console.log(parsedData);
  this.setState({
    page: this.state.page - 1,
    articles: parsedData.articles, loading: false
  });
// this.setState.({page:this.state.page - 1});
// this.updateNews()
}

handleNextClick=async()=>{
console.log("next")
if(this.state.page + 1 > Math.ceil(this.state.totalResults/this.props.pageSize)){
}
else{
 let url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=b47a716867bd49da90f123de18e2391e&page=${this.state.page + 1}&pageSize=${this.props.pageSize}`;
  this.setState({ loading: true });
  let data = await fetch(url);
  let parsedData = await data.json();
  console.log(parsedData);
  this.setState({
    page: this.state.page + 1,
    articles: parsedData.articles,
    loading:false
  });
}
// this.setState.({page:this.state.page + 1});
// this.updateNews()

}

  /*async componentDidMount(){
  console.log("cdm");
   let url="https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=business&apiKey=b47a716867bd49da90f123de18e2391e";
   let data= await fetch(url);
   let parsedData= await data.json()
   console.log(parsedData);
   this.setState=({articles:parsedData.articles})
} **/

  
/*async componentDidMount() {
  console.log("cdm");
let url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=business&apiKey=b47a716867bd49da90f123de18e2391e&page=${this.state.page - 1}&pageSize=${}`;

  this.setState({ loading: true });
  let data = await fetch(url);
  let parsedData = await data.json();
  console.log(parsedData);
  this.setState({ articles: parsedData.articles, totalResults: parsedData.totalResults });
}**/

  componentDidUpdate(prevProps, prevState) {
    if (prevState.articles !== this.state.articles) {
      // Animate news items on scroll
      gsap.fromTo(".news-item", 
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.1,
          scrollTrigger: {
            trigger: ".row",
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          }
        }
      );
    }
  }

  render() {
    return (
      <div className="container p-4">
        <h2 className="text-center" style={{margin:'35px '}} ><b>NewsMonkey - Top {(this.props.category)} Headlines</b></h2>
        {/* <Spinner/> */}
        <div className="row">
          {this.state.articles && this.state.articles.length > 0 ? this.state.articles.map((element)=>{
            return <div className="col-md-4 news-item" key={element.url}>
            <NewsItem title={element.title?element.title.slice(0,45):""} description={element.description?element.description.slice(0,85):""} imageUrl={element.urlToImage} newsUrl={element.url}
            author={element.author} date={element.publishedAt} source={element.source.name}/>
          </div>
          }) : <div className="text-center">Loading news...</div>}
        </div>
        <div className="container d-flex justify-content-between">
          <button disabled={this.state.page<=1} type="button" className="btn btn-dark" onClick={this.handlePrevClick}>&laquo; Previous</button>
          <button disabled={this.state.page + 1 > Math.ceil(this.state.totalResults/this.props.pageSize)} type="button" className="btn btn-dark" onClick={this.handleNextClick}>Next &raquo;</button>
        </div>
      </div>
    );
  }
}

export default News;
