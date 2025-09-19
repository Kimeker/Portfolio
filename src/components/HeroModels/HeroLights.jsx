
const HeroLights = () => {
  return (
    <>
        
        <spotLight position={[2, 3, 4]} intensity={60} color="white"/>
         <spotLight position={[2, 5, 6]} intensity={30} color="blue"/>
        <spotLight position={[-3, 5, 5]} intensity={60} color="#9d4edd" penumbra={1} angle={0.4}/>
        <pointLight position={[0, 1, 0]} intensity={10} color="#7209b7"/>
        <pointLight position={[1, 2, -2]} intensity={20} color="#0d00a4"/>
    </>
  )
}

export default HeroLights