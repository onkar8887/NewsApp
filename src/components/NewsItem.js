import React, { Component } from 'react'

export class NewsItem extends Component {
 
  render() {
     let {title,description,imageUrl,newsUrl,author,date, source} = this.props;
    return (
      <div className="my-3">
        <div className="card">
           <span className="position-absolute top-0 translate-middle badge rounded-pill bg-danger" style={{left:"90%", zIndex:'1'}}>{source}
           <span className="visually-hidden">unread messages</span>
           </span>
           <img src={!imageUrl?"https://i.insider.com/690266a3599d46a4ccc11550?width=1200&format=jpeg":imageUrl} className="card-img-top" alt="..."/>
           <div className="card-body">
            <h5 className="card-title">{title}...</h5>
            <p className="card-text">{description}</p>
           
            <p className="card-text"><small className="text-body-secondary">By {!author?"Unknown":author} on {date}</small></p>
            <a href={newsUrl} target="_blanck" className="btn btn-sm btn-dark">Read More...</a>
           </div>
          </div>
      </div>
    )
  }
}

export default NewsItem