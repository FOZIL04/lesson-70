// import React, {  useState } from 'react'
import { useState } from 'react'
// import { useTranslation } from 'react-i18next'
import i18n from "./i18n"
const App = () => {
  const [lang, setLang] = useState(null)
  const {t, i18n} = useTranslation()
  const changeLang =(e)=>{
    setLang(e.target.value)
    i18n.changeLanguage(e.target.value)
    console.log(i18n)
  }
  return (
    <div>
      <nav className='bg-blue-950 py-5 '>
        <div className="max-w-300 mx-auto w-full flex items-center justify-between">
            <ul className='flex gap-5'>
              <li className='text-white'>{t("home")}</li>
              <li className='text-white'>{t("About")}</li>
              <li className='text-white'>{t("Services")}</li>
              <li className='text-white'>{t("Articles")}</li>
              <li className='text-white'>{t("Contact")}</li>
            </ul>
            <select onChange={changeLang} className='bg-white py-1 px-2 rounded-[5px]'  >
              <option value="uz">Uz</option>
              <option value="ru">Ru</option>
              <option value="en">En</option>
            </select>
        </div>
      </nav>
      <section>
        <p>{t("davomat")}</p>
      </section>
    </div>
  )
}

export default App
