import homeStyles from '../styles/Home.module.css';
import fs from 'fs';


export default function Home(props) {
  return (
    <div className={homeStyles.container}>
      <h1 className={homeStyles.title}>JayJay Star</h1>
    </div>
  )
}

export const getStaticProps = async () => {
  // Read data.json directly, since the API route isn't running during a build
  const posts = fs.existsSync("data.json")
    ? fs.readFileSync("data.json", "utf-8")
    : null;

  return {
    props: {
      posts
    }
  }
}