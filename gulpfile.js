import gulp from "gulp";
import * as dartSass from "sass";
import gulpSass from "gulp-sass";
import autoprefixer from "gulp-autoprefixer";
import cssbeautify from "gulp-cssbeautify";
import cleanCSS from "gulp-clean-css";
import rename from "gulp-rename";
import browserSync from "browser-sync";

const sass = gulpSass(dartSass);
const bs = browserSync.create();

const paths = {
  scss: "assets/scss/**/*.scss",
  css: "assets/css",
  html: "./*.html",
};

export function styles() {
  return gulp
    .src(paths.scss)
    .pipe(sass().on("error", sass.logError))
    .pipe(
      autoprefixer({
        cascade: false,
      }),
    )

    .pipe(
      cssbeautify({
        indent: "  ",
        autosemicolon: true,
      }),
    )
    .pipe(gulp.dest(paths.css))

    .pipe(cleanCSS({ level: 2 }))
    .pipe(rename({ suffix: ".min" }))
    .pipe(gulp.dest(paths.css))
    .pipe(bs.stream());
}

export function serve() {
  bs.init({
    server: {
      baseDir: "./",
    },
    notify: false,
  });

  gulp.watch(paths.scss, styles);
  gulp.watch(paths.html).on("change", bs.reload);
}

export const build = gulp.series(styles);
export default gulp.series(styles, serve);
