import SkillsContainer from './Skills/SkillsContainer';
import EducationContainer from './Educations/EducationContainer';
import CertificatesContainer from './Certificates/CertificatesContainer';

export default function MoreAboutMeSection() {

    return (
        <div id='about-me' className="flex flex-col w-[100%] px-4 md:gap-20 gap-10 place-content-center place-items-center md:col-span-2 justify-center lg:col-span-1">
            <h1 className="text-5xl  dark:text-light-500 text-dark-500 text-center">More <span className="text-primary-500">About</span> Me</h1>
            <section className='grid md:px-0 w-full px-4 grid-cols-1 place-content-center md:grid-cols-2 lg:grid-cols-3 gap-10 md:gap-20 md:w-[90%]'>
                <EducationContainer />
                <CertificatesContainer />
                <SkillsContainer />
            </section>
        </div>
    );
}
