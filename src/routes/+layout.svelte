<script>
    import "../app.css";
</script>

<header class="mt-8 ml-4 border-b-2 border-gray-800 w-full">
    <h1 class="title mb-0 font-extrabold"><span class="highlight">Research Next Door</span></h1>
    <p class="font-normal mt-1 title">
        A seminar series where we get to know researchers working at the
        <a href="https://di.unipi.it">Computer Science Department</a>
        of the <a href="https://unipi.it">University of Pisa</a>.
    </p>
</header>

<main class="ml-4">
    <slot />
</main>

<footer class="mt-4 ml-4 border-t-2 border-gray-800">
    <!-- text should be right aligned -->
    <p class="font-normal title text-right">
        Made with ❤️ by the Department's Communication Team 🦉
    </p>
</footer>

<style>
    :global(body) {
        max-width: 1200px;
        margin: auto;
    }
</style>
