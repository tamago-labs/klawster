import Hero from "../components/Home/Hero" 


export const Home = ({ onNavigate }) => {

    return (
        <div className="flex min-h-screen flex-col">
            <Hero onNavigate={onNavigate} /> 
        </div>
    );
};
