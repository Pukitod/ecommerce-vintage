<template>
    <router-link 
      to="/signup" 
      class="header__signup btn btn-outline-primary d-flex justify-content-evenly align-items-center text-decoration-none p-2 px-3"
      style="color: #4c4ddc; text-align: right"
    >
      <p class="mb-0">Sign Up</p>
    </router-link>
    <router-link 
      to="/login" 
      class="header__login p-2 px-3 text-center d-flex justify-content-center align-items-center text-decoration-none ms-3"
      style="color: white; background-color:#4c4ddc; text-align: right; border-radius: 5px;"
    >
      <p class="mb-0">Login</p>
    </router-link>

    <div class="dropdown ms-3">
      <button 
        class="btn btn-sm dropdown-toggle p-3 py-2 fs-6" 
        data-bs-toggle="dropdown"
      >
        EN
      </button>

      <ul class="dropdown-menu dropdown-menu-end">
        <li><button class="dropdown-item py-1">🇺🇸 EN</button></li>
        <li><button class="dropdown-item py-1">🇮🇩 ID</button></li>
        <li><button class="dropdown-item py-1">🇯🇵 JP</button></li>
      </ul>
    </div>


  </template>