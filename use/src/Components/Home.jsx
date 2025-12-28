import {Link} from 'react-router-dom';
const Home = () => {
    
  return (
    
    <div>
        
        <h1>Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Saepe dolores auto veritatis. Reprehenderit eveniet qui dignissimos.
            Officia nisi numquam labore nesciunt,
            quia ipsam iste? Illo odio quis velit tenetur aperiam?
            Fugit pariatur molestias reprehenderit et placeat
            quisquam architecto cumque velit voluptas! At veritatis sapiente,
            doloribus porro ab in quis, necessitatibus praesentium harum quam tempore
            incidunt sint delectus libero? Fugit,illo.</h1>
        
        
        <Link to='/about' state={{ saba:"home from components"}} className='bg-amber-500'>GO TO About</Link>


    </div>
  )
}

export default Home