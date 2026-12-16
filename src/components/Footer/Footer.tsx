import { MY_CONTACTS } from "../../constants/MyContacts";
import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaPhone,
  FaTelegram,
  FaWhatsapp,
} from "react-icons/fa6";

export default function Footer() {
  return (
    <footer
      id="footer"
      className="flex flex-col gap-10 sm:w-[80%] place-self-center pb-10  dark:text-light-500 text-dark-500"
    >
      <hr />
      <div className="grid gap-2 grid-cols-2 sm:gap-5 md:grid-cols-3 place-content-center place-items-center ">
        <div className="flex gap-2 place-items-center place-content-start  sm:w-40">
          <FaGithub className="text-primary-500 sm:text-2xl text-base" />{" "}
          <a className="sm:text-base text-sm" href={MY_CONTACTS.github}>
            Github
          </a>
        </div>
        <div className="flex gap-2 place-items-center place-content-start  sm:w-40">
          <FaEnvelope className="text-primary-500 sm:text-2xl text-base" />{" "}
          <a className="sm:text-base text-sm" href={MY_CONTACTS.gmail}>
            Gmail
          </a>
        </div>
        <div className="flex gap-2 place-items-center place-content-start  sm:w-40">
          <FaLinkedin className="text-primary-500 sm:text-2xl text-base" />{" "}
          <a className="sm:text-base text-sm" href={MY_CONTACTS.linkedin}>
            Linkedin
          </a>
        </div>
        <div className="flex gap-2 place-items-center place-content-start text-sm sm:text-base sm:w-40">
          <FaPhone className="text-primary-500 sm:text-2xl text-base" />{" "}
          {MY_CONTACTS.phoneNumber}
        </div>
        <div className="flex gap-2 place-items-center place-content-start  sm:w-40">
          <FaTelegram className="text-primary-500 sm:text-2xl text-base" />{" "}
          <a
            className="sm:text-base text-sm"
            href={MY_CONTACTS.telegramUsername}
          >
            Telegram
          </a>
        </div>
        <div className="flex gap-2 place-items-center place-content-start  sm:w-40">
          <FaWhatsapp className="text-primary-500 sm:text-2xl text-base" />{" "}
          <a className="sm:text-base text-sm" href={MY_CONTACTS.whatsapp}>
            Whatsapp
          </a>
        </div>
      </div>
    </footer>
  );
}
