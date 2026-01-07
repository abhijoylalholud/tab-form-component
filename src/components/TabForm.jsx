import { useState } from 'react';
import Profile from './Profile';
import Interests from './Interests';
import Settings from './Settings';

const TabForm = () => {
    const [data, setData] = useState({
        name: 'Abhijoy Samaddar',
        age: '31',
        email: 'abhijoy.samaddar@gmail.com',
        interests: ["music", "east bengal", "coding"],
        theme: 'dark'
    });

    const [errors, setErrors] = useState({
        //name: 'Name is not valid'
    });

    const [activeTab, setActiveTab] = useState(0);

    const tabs = [
        {
            name: 'Profile',
            component: Profile,
            validate: () => {
                const err = {};
                if(!data.name || data.name.length < 2) {
                    err.name = "Name is not valid";
                }
                if(!data.age || data.age < 18) {
                    err.age = "Age is not valid";
                }   
                if(!data.email || !data.email.includes('@')) {
                    err.email = "Email is not valid";
                }
                setErrors(err);
                //return err.name || err.age || err.email ? false : true;
                return Object.keys(err).length === 0;
            }
        },
        {
            name: 'Interests',
            component: Interests,
            validate: () => {
                const err = {};   
                if(!data.interests || data.interests.length < 1) {
                    err.interests = "Select at least one interest";
                } 
                setErrors(err);
                //return err.interests ? false : true;
                return Object.keys(err).length === 0;
            }
        },
        {
            name: 'Settings',
            component: Settings,
            //validate: () => true,
            validate: () => {
                return true;
            }
        }
    ];

    const ActiveTabComponent = tabs[activeTab].component;

    const handleNextClick = () => {
        if(tabs[activeTab].validate()) {
            setActiveTab((prev) => prev + 1);
        }
    };

    const handlePrevClick = () => {
        if(tabs[activeTab].validate()) {
            setActiveTab((prev) => prev - 1);
        }
    };

    const handleSubmiClick = () => {
        //Make API call
        console.log(data);
    };

    return (
        <div>
            <div className="heading-container">
                {tabs.map((t, index) => (
                    <div 
                        className="heading" 
                        key={index}
                        onClick={() => tabs[activeTab].validate() && setActiveTab(index)}
                    >
                        {t.name}
                    </div>
                ))}
            </div>

            <div className='tab-body'>
                <ActiveTabComponent data={data} setData={setData} errors={errors} />
            </div>
            <div>
                {activeTab > 0 && <button onClick={handlePrevClick}>Prev</button>}
                {activeTab < tabs.length - 1 && <button onClick={handleNextClick}>Next</button>}
                {activeTab === tabs.length - 1 && <button onClick={handleSubmiClick}>Submit</button>}
            </div>
        </div>
    )
}

export default TabForm