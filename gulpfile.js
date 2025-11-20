var gulp = require('gulp');
var sass = require('gulp-sass')(require('sass'));
var cssnano = require('gulp-cssnano');
var autoprefixer = require('gulp-autoprefixer');
var imagemin = require('gulp-imagemin');
var concat = require('gulp-concat');
var uglify = require('gulp-uglify');
var rename = require('gulp-rename');
var browserSync = require('browser-sync').create();

gulp.task('html', function() {
    return gulp.src('app/*.html')
        .pipe(gulp.dest('dist'))
        .pipe(browserSync.stream());
});

gulp.task('sass', function() {
    return gulp.src('app/sass/*.scss')
        .pipe(concat('styles.scss'))
        .pipe(sass())
        .pipe(autoprefixer())
        .pipe(cssnano())
        .pipe(rename({suffix: '.min'}))
        .pipe(gulp.dest('dist/css'))
        .pipe(browserSync.stream());
});

gulp.task('scripts', function() {
    return gulp.src('app/js/*.js')
        .pipe(concat('scripts.js'))
        .pipe(uglify())
        .pipe(rename({suffix: '.min'}))
        .pipe(gulp.dest('dist/js'))
        .pipe(browserSync.stream());
});

gulp.task('imgs', function() {
    return gulp.src('app/img/*.+(jpg|jpeg|png|gif)')
        .pipe(imagemin())
        .pipe(gulp.dest('dist/img'))
});

gulp.task('serve', function() {
    browserSync.init({
        server: {
            baseDir: "dist"
        }
    });

    gulp.watch("app/*.html", gulp.series('html'));
    gulp.watch("app/sass/*.scss", gulp.series('sass'));
    gulp.watch("app/js/*.js", gulp.series('scripts'));
    gulp.watch("app/img/*", gulp.series('imgs'));
});

gulp.task('default', gulp.series('html','sass','scripts','imgs','serve'));
