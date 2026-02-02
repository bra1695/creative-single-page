<script setup>
import AboutSectionComponent from './components/AboutSectionComponent.vue';
import FooterSectionComponent from './components/FooterSectionComponent.vue';
import HeaderComponent from './components/HeaderComponent.vue';
import HeroSectionComponent from './components/HeroSectionComponent.vue';
import ProjectsComponent from './components/ProjectsComponent.vue';
import LoadingComponent from './components/LoadingComponent.vue';

</script>

<template>
    <LoadingComponent />
    <div id="home">
        <HeaderComponent />
    </div>
    <HeroSectionComponent />
    <div id="about">
        <AboutSectionComponent />
    </div>
    <div id="projects">
        <ProjectsComponent />
    </div>
    <FooterSectionComponent />
</template>

<style scoped></style>
