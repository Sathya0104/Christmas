import './Home.css'

const Home =() => {
    return(
        <>
        <div className="Main-Container">
      {/* Stars Image */}
      <img src="https://res.cloudinary.com/dawp5ufzd/image/upload/v1765970132/stars_znx73c.png" alt="stars" className="stars" />

      {/* Snowflakes */}
      <div className="snowflake">❄</div>
      <div className="snowflake">❄</div>
      <div className="snowflake">❄</div>
      <div className="snowflake">❄</div>
      <div className="snowflake">❄</div>
      <div className="snowflake">❄</div>
      <div className="snowflake">❄</div>
      <div className="snowflake">❄</div>
      <div className="snowflake">❄</div>
      <div className="snowflake">❄</div>
      <div className="snowflake">❄</div>
      <div className="snowflake">❄</div>
      <div className="snowflake">❄</div>
      <div className="snowflake">❄</div>
      <div className="snowflake">❄</div>
      <div className="snowflake">❄</div>
      <div className="snowflake">❄</div>
      <div className="snowflake">❄</div>
      <div className="snowflake">❄</div>
      <div className="snowflake">❄</div>

      {/* Stars falling from top */}
      <div className="falling-container">
        <div className="star"></div>
        <div className="star"></div>
        <div className="star"></div>
        <div className="star"></div>
        <div className="star"></div>
        <div className="star"></div>
        <div className="star"></div>
        <div className="star"></div>
        <div className="star"></div>
        <div className="star"></div>
      </div>

      {/* Santa Sled */}
      <img src="https://res.cloudinary.com/dawp5ufzd/image/upload/v1765970130/sled_nby1wt.png" className="sled s1" alt="Sled" />

      {/* Santa Images */}
      <img src="https://res.cloudinary.com/dawp5ufzd/image/upload/v1765970131/santa_kto5yi.png" className="santa-left" alt="Santa" />
      <img src="https://res.cloudinary.com/dawp5ufzd/image/upload/v1765970136/santaaaa_hs4xrj.png" className="santa-right" alt="Santa" />

      {/* Center Text */}
      <div className="Name">
        <h1 className="merry">MERRY</h1>
        <h1 className="christmas">CHRISTMAS</h1>
      </div>

      {/* Snowman & Christmas Tree */}
      <img
        src="https://res.cloudinary.com/dawp5ufzd/image/upload/v1765970135/snowman1_uicdlh.png"
        className="snowman-left"
        alt="Snowman Left"
      />
      <img
        src="https://res.cloudinary.com/dawp5ufzd/image/upload/v1765970132/christmas_tree_lyvqtw.png"
        className="christmas-tree"
        alt="Christmas Tree"
      />

      {/* Ground */}
      <div className="ground"></div>

      {/* Music */}
      <audio autoPlay loop>
        <source src="/assets/chri bgm.mp3" type="audio/mpeg" />
      </audio>
    </div>

        </>
    )
}

export default Home 