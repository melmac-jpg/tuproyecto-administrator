 /**
  * Utilities for seg component
  *
  */
 (function (factory) {
    if (typeof define === 'function' && define.amd) {
        // AMD. Register as an anonymous module.
        define(['jquery', window, window.document], factory);
    } else if (typeof module === 'object' && module.exports) {
        // Node/CommonJS
        if(window) {
            module.exports = exports.default = factory(window.jQuery || require('jquery'), window, window.document);
        }else {
            module.exports = exports.default = factory(require('jquery'), global, global.document);
        }

    } else {
        // Browser globals
        window.Misc = factory(window.jQuery, window, window.document);
    }
}(function( $, window, document, undefined ){
    var Misc = {
            /**
             *  Serialize form into json format
             *
             *  @param { string } name class or id of the html element to embed the loader
             *  @return { object } form into json
             *
             */
            formToJson: function( selector ){
                var o = {}, a = [];
                if( $.prototype.isPrototypeOf(selector) ){
                    a = selector.serializeArray();
                }
                else{
                    a = $(selector).serializeArray();
                }

                $.each( a, function() {
                    if ( o[ this.name ] !== undefined ) {
                        if ( ! o[this.name].push ) {
                            o[ this.name ] = [ o[ this.name ] ];
                        }

                        o[ this.name ].push( this.value || '' );

                    } else {
                        o[ this.name ] = this.value || '';
                    }
                });

                return o;

            }

           /**
             * Helps in the process of making a ajax requests
             *
             * @param { object } Options for configuring the ajax request
             * @param { object } data object to be sent
             */
        ,   ajaxHandler: function( options, data ) {

                 var result
                 ,   defaults = {
                         type: 'post'
                     ,   url: 'index.php'
                     ,   data: data
                     ,   async: false
                     ,   success: function( data ) {
                                 result = data;
                         }

                     ,   error: function ( XMLHttpRequest, textStatus, errorThrown ) {
                                 console.log( "error :" + XMLHttpRequest.responseText );
                         }
                     }

                 // Merge defaults and options
                 options = $.extend( {}, defaults, options );

                 // Do the ajax request
                 $.ajax( options );

                 // Return the response object
                 return result;

            }

            /**
            * Given an array of required fields, this function
            * checks whether the second argument have them
            */
        ,   validateEmptyFields: function( required, objectData, errors ) {


                $.each( required, function( key, value ) {

                    if ( objectData[ value ] == null || objectData[ value ] == "" ) {

                        errors.push( value );

                    }

                });

                return errors;

            }

            /**
            * Given an array of required fields, this function
            * checks whether the second argument have them
            */
        ,   validateEmptyObjectAttrs: function( _object, errors ) {

                $.each( _object, function( key, value ) {

                    if ( value == null || value == "" ) {

                        errors.push( key );

                    }

                });

                return errors;

            }

            /**
            *
            * Validate only numbers
            * @param { string } the string to validate
            *
            */
        ,   justNumbers: function( value ){

                var pattern = /^\d+$/
                ,   exp = new RegExp( pattern );


                if( typeof value == 'undefined' )
                    return false;


                return exp.test( value );

            }

            /**
            *
            * Validate only letters
            * @param { string } the string to validate
            *
            */
        ,   justLetters: function( value ){

                var pattern = /^[ñA-Za-z _]*[ñA-Za-z][ñA-Za-z _]*$/
                ,   exp = new RegExp( pattern );


                if( typeof value == 'undefined' )
                    return false;


                return exp.test( value );

            }

            /**
            * Converts latin string to anglo
            *
            * @param { string } the string to be sanitized
            * @param { bool } numbers are allowed or not
            * @param { bool } special characters are allowed or not
            * @param { bool } blank spaces are allowed or not
            * @param { string } blank spaces are allowed or not
            * @param { string } blank spaces are replaced to
            * @return { string } the string sanitized
            *
            */
        ,   latinToAnglo: function( value, allowNumbers, allowSpecial, allowSpaces, replace ){

                if( typeof replace == 'undefined' || replace == null )
                    replace = '';

                value = value.replace(/[ÀÁÂÃÄÅ]/,"A");
                value = value.replace(/[àáâãäå]/,"a");
                value = value.replace(/[ÈÉÊË]/,"E");
                value = value.replace(/[èéêë]/,"e");
                value = value.replace(/[íìîï]/,"i");
                value = value.replace(/[ÍÌÎÏ]/,"I");
                value = value.replace(/[óòôö]/,"o");
                value = value.replace(/[ÒÓÔÖ]/,"O");
                value = value.replace(/[úùûü]/,"u");
                value = value.replace(/[ÚÙÛÜ]/,"U");
                value = value.replace(/[çÇ]/,"c");
                value = value.replace(/[ñ]/,"n");
                value = value.replace(/[Ñ]/,"N");

                if( ! allowNumbers )
                    value = value.replace(/[1234567890]/g, '');

                if( ! allowSpecial )
                    value = value.replace(/[&\/\\#,+()$~%.'":*?<>{}]/g, '' );

                if( ! allowSpaces )
                    value = value.replace( /[  ]/g, replace);

                return value;
            }

            /**
            * Check whether an string is a correct email
            * @param { str } String to test
            * @return { bool }
            */
        ,   isEmail: function( string ) {

                var emailExpression = /^([a-zA-Z0-9_\.\-])+\@(([a-zA-Z0-9\-])+\.)+([a-zA-Z0-9]{2,4})+$/;

                return emailExpression.test( string );
            }

            /**
            * Sets a countdown
            *
            * @param { object } arguments to set: count, limit, selector, callback
            * @return { function } the callback passed, return otherwise
            *
            */
        ,   setCountdown: function( args ){

                var counter=setInterval( reverse, 1000); //1000 will  run it every 1 second

                function reverse(){

                    args.count = args.count - 1;

                    if ( args.count <= args.limit    ) {

                        clearInterval( counter);

                        if ( args.callback !== null ) {

                            args.callback.call();
                        }

                        return;
                    }

                    $( args.selector ).text( args.count );
                }
            }

            /**
            * Sets a countdown a display the text in a HTML Object, triggers a function callback when reaches the limit
            *
            * @param { object } args with data {

                        duration: ( int ) duration in milliseconds
                    ,   interval: ( int ) interval of the count down in milliseconds
                    ,   limit: ( int ) limit until callback executes
                    ,   selector: ( string ) jQuery selector string
                    ,   callback: ( function ) function callback
                }
            *
            * @return { function } Callback function
            *
            */
        ,   humanCountDown: function( args ){

                var counter = setInterval( humanReverse, 1000)
                ,   _this = this;

                function humanReverse(){

                    args.duration = args.duration - args.interval;

                    var mom = moment( args.duration ).format( 'mm:ss' );

                    if ( args.duration < args.limit ) {

                        clearInterval( counter);

                        if ( args.callback !== null ) {

                            args.callback.call();
                        }

                        return;
                    }

                    $( args.selector ).text( mom );
                }

            }

        ,   showNotification: function( type, message, time ){

                var div = $( '<div>' ),
                    span = $( '<span>' ),
                    elmIcon = $( '<i>' );

                span.html( message );

                div.addClass('global-notification');
                div.addClass( type ); //error, success, warning, info
                div.css('display', 'none');
                div.append(elmIcon);
                div.append(span);

                $( 'body' ).append( div );
                $( '.global-notification' ).fadeIn();

                // $( '.global-notification' ).removeClass( 'error, success, warning, info' );
                // $( '.global-notification' ).addClass( type );
                // $( '.global-notification' ).text( message );
                // $( '.global-notification' ).fadeIn();

                this.closeOnClickOut( div[0], true );

                if( time != 0 ){
                    setTimeout( function(){
                        $( '.global-notification' ).fadeOut( 'normal', function(){ $(this).remove(); } );
                    }, time);

                    return;
                }
            }

            /**
            * validates if object is empty
            *
            */
        ,   isEmptyObject: function( obj ){

                // Speed up calls to hasOwnProperty
                var hasOwnProperty = Object.prototype.hasOwnProperty;

                // null and undefined are "empty"
                if (obj == null) return true;

                // Assume if it has a length property with a non-zero value
                // that that property is correct.
                if (obj.length && obj.length > 0)    return false;
                if (obj.length === 0)  return true;

                // Otherwise, does it have any properties of its own?
                // Note that this doesn't handle
                // toString and toValue enumeration bugs in IE < 9
                for (var key in obj) {
                    if (hasOwnProperty.call(obj, key)) return false;
                }

                return true;
            }

            /**
            * Hides an element when it is clicked outiside
            * @param { string } string for the jQuery selector like: ".my-class"
            * @return { null }
            */
        ,   closeOnClickOut: function( selector, remove, callback ) {

                if ( typeof remove == 'undefined' );
                        remove = false;

                $( document ).mouseup( function( e ) {

                    if ( ! $( selector ).is( ":visible" ) ) {
                        return;
                    }

                    if ( $( selector ).has( e.target ).length === 0 ) {

                        if( remove ){
                            $( selector ).fadeOut('normal', function() {
                                $( this ).remove();
                            });
                        }else{
                            $( selector ).fadeOut();
                        }
                        if ( callback != null ) {
                            callback.call();
                        }
                    }
                });

            }

            /**
            * Sets dots in numbers
            *
            * @param { numeric } the number to be changed
            * @return { string } the number with dots
            *
            */
        ,   numberDots: function( num ){

                var number = new String( num );

                var result = '';

                while( number.length > 3 ){

                 result = '.' + number.substr(number.length - 3) + result;

                 number = number.substring(0, number.length - 3);

                }

                result = number + result;

                return result;

            }

            /**
            * Clear all window intervals started previously
            *
            */
        ,   clearAllIntervals: function(){

                var interval_id = window.setInterval("", 9999);
                // Get a reference to the last interval +1
                for (var i = 1; i < interval_id; i++)
                    window.clearInterval( i );
            }

            /**
            * Show modal window and render a template, runs a callback function too
            *
            * @param { object } configuration object {

                  @param { string } modal header title
                , @param { string } html content
                , @param { numeric } width
                , @param { numeric } height
                , @param { function } a callback function to be called after show
            }
            *
            */
        ,   showModalWindow: function( config ){
                // console.log( config );

                if( !({}).toString.call(config).slice(8,-1) === 'Object' )
                    return;

                var modalHtml = '<div class="modal-over-screen"></div><div class="box-modal-single">';
                modalHtml += '<a href="../images" class="close-modal-button"></a>';
                if( typeof config.title != undefined){
                    modalHtml += '<h4 class="title-modal-single">'+config.title+'</h4>';
                }
                modalHtml += '<div class="content-modal-single">'+config.content+'</div>';
                modalHtml += '</div>';

                $( 'body ').append( modalHtml );

                //estilos a la ventana modal
                $( '.box-modal-pqr' ).css({
                    'display': 'none',
                    'position': 'fixed',
                    'z-index': '99999',
                    'left': '50%',
                    'top': '50%',
                    'width': config.width - 28,
                    'height': config.height - 28,
                    'margin-left': '-' + (config.width / 2) + 'px',
                    'margin-top': '-'+ ( config.height / 2) + 'px'
                });

                //estilos a la pantalla negra de fondo
                $( '.modal-over-screen' ).css( {
                        'display': 'none',
                        'position': 'fixed',
                        'top': '0',
                        'left':'0',
                        'width': '100%',
                        'height': '100%',
                        'z-index': '9999',
                        'background-color': 'rgba(0, 0, 0, 0.5)',
                        'color': '#FFF'
                    } );

                //estilos a el contenido que se le pasa
                $( '.content-modal-pqr' ).css({
                        'width': '100%',
                        'height': '100%'
                });

                $( '.titulo-modal-pqr' ).css({
                        'text-align': 'left',
                        'margin': '0px',
                        'padding': '0px',
                        'font-family': 'Open Sans',
                        'font-style': 'italic',
                        'font-weight': 'bold',
                        'font-size': '16px',
                        'color': '#E02229'
                });

                $( '.modal-over-screen' ).fadeIn();
                $( '.box-modal-pqr' ).fadeIn();

                this.closeModalWindow();

                // runs a callback after show
                if( typeof callback != 'undefined' ){
                    callback.call();
                }
            }

            /**
            * Close modal window
            *
            */
        ,   closeModalWindow: function(){

                var callback_remove = function(){ $(this).remove(); }

                $( document ).ready( function(){

                    $( 'body' ).delegate( '.close-modal-button', 'click', function( e ){

                        e.preventDefault();

                        $( '.content-modal-pqr' ).html( '' );
                        $( '.modal-over-screen' ).fadeOut( 'normal' , callback_remove);
                        $( '.box-modal-pqr' ).fadeOut( 'normal' , callback_remove);

                    });

                    $( 'body' ).delegate( '.modal-over-screen', 'click', function(e){

                        $( '.content-modal-pqr' ).html( '' );
                        $( '.modal-over-screen' ).fadeOut( 'normal' , callback_remove);
                        $( '.box-modal-pqr' ).fadeOut( 'normal' , callback_remove);
                    });
                });


                // Esc key press
                $( document ).keyup( function( e ){

                    var keyCode = e.which || e.keyCode;

                    if( keyCode == 27 ){
                        $( '.content-modal-pqr' ).html( '' );
                        $( '.modal-over-screen' ).fadeOut( 'normal' , callback_remove );
                        $( '.box-modal-pqr' ).fadeOut( 'normal' , callback_remove);
                    }
                });
            }

            /**
            * Close modal window
            *
            */
        ,   _closeModalWindow: function(){

                $( '.box-modal-pqr .body' ).html( '' );
                $( '.modal-over-screen' ).fadeOut();
                $( '.box-modal-pqr' ).fadeOut();
            }

            /**
            *
            *
            */
        ,   htmlEntities: function( str ) {
                return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
            }

            /**
            * Parse a json string to JS format
            *
            */
        ,   jsonToObject: function( text ){


                text = text.replace(/'/g, '"');

                var object = JSON.parse( text, function (key, value) {
                        var type;
                    if (value && typeof value === 'object') {
                        type = value.type;
                        if (typeof type === 'string' && typeof window[type] === 'function') {
                            return new (window[type])(value);
                        }
                    }
                    return value;
                });

                return object;
            }

            /**
            * Gets any elements from array in random and withot repeat
            *
            * @param { array } array of elements
            * @param { numeric } number of items to be get
            *
            *
            */
        ,   randomFrom: function ( array, n ) {
                var at = 0;
                var tmp, current, top = array.length;

                if(top) while(--top && at++ < n) {
                    current = Math.floor(Math.random() * (top - 1));
                    tmp = array[current];
                    array[current] = array[top];
                    array[top] = tmp;
                }

                return array.slice(-n);
            }

            /**
            * Customize some functions from Date
            *
            */
        ,   customizeDate: function(){

                Date.prototype.getHoursTwoDigits = function(){
                    var retval = this.getHours();
                    if (retval < 10){
                        return ("0" + retval.toString());
                    }else {
                        return retval.toString();
                    }
                }

                Date.prototype.getMinutesTwoDigits = function(){
                    var retval = this.getMinutes();
                    if (retval < 10){
                        return ("0" + retval.toString());
                    }else {
                        return retval.toString();
                    }
                }
            }

            /**
            * Redirect to an specific url or refresh the page
            * @param { string } the url to be redirect to
            *
            */
        ,   redirect: function( url ){
                if( url != undefined && url != '' && this.isUrl(url) ){
                    window.location = url;
                }else{
                    window.location.reload();
                }
            }

        /**
            * random array
            *
            * @param { Array } the number to be changed
            * @return { Array } the number with dots
            *
            */
        ,   shuffle: function(array){
              var j, temp;
              for(var i = array.length - 1; i > 0; i--){
                j = Math.floor(Math.random() * (i + 1));
                temp = array[i];
                array[i] = array[j];
                array[j] = temp;
              }
              return array;
            }

        /**
        * metodo rtrim como el del lenguaje php
        */
        , rtrim: function( str, filter ){

            if( str === null || str === undefined)
                return str;

            filter || ( filter = '\\s|\\&nbsp;' );

            var pattern = new RegExp('(' + filter + ')*$', 'g');
            return str.toString().replace(pattern, "");
        }

        /**
        * metodo ltrim como el del lenguaje php
        */
        , ltrim: function( str, filter ){

            if( str === null || str === undefined)
                return str;

            filter || ( filter = '\\s|\\&nbsp;' );

            var pattern = new RegExp('^(' + filter + ')*', 'g');
            return str.toString().replace(pattern, "");
        }

        /**
        * metodo trim como el del lenguaje php
        */
        , trim: function( str, filter ){

            filter || ( filter = '\\s|\\&nbsp;' );
            return this.ltrim( this.rtrim(str, filter), filter );
        }

        /**
        * validate the urls
        */
        , isUrl : function( str ){

            // var patt = /^(http[s]?:\/\/(www\.)?|ftp:\/\/(www\.)?|www\.){1}([0-9A-Za-z-\.@:%_\+~#=]+)+\.[a-zA-Z]{2,3}(\/([^\n\r\s])*)?(\?([^\n\r\s])*)?/i;
            var patt = /^(http[s]?:\/\/(www\.)?|ftp:\/\/(www\.)?|www\.){1}([0-9A-Za-z-\.@:%_\+~#=]+)+(\/(.)*)?(\?(.)*)?/i;

            return patt.test( str );
        }

        /**
        * extrac the urls
        */
        , pullUrl : function( str ){

            var patt = /((http[s]?:\/\/(www\.)?|ftp:\/\/(www\.)?|www\.){1}([0-9A-Za-z-\.@:%_\+~#=]+)+\.[a-zA-Z]{2,3}(\/([^\n\r\s])*)?(\?([^\n\r\s])*)?)/gi;

            var _return = patt.exec( str );

            if( ({}).toString.call(_return).slice(8,-1) === 'Array' )
                return _return[0];

            return _return;
        }

        /**
        * wrap url to a link element
        */
        , urlWrapLink : function( str ){

            var patt = /((http[s]?:\/\/(www\.)?|ftp:\/\/(www\.)?|www\.){1}([0-9A-Za-z-\.@:%_\+~#=]+)+\.[a-zA-Z]{2,3}(\/([^\n\r\s])*)?(\?([^\n\r\s])*)?)/gi;

            return str.replace( patt, '<a href="$&" target="_blank">$&</a>' );
        }

        /**
        *  Sets a loading spinner in a box
        * @param { selector } String|Object Selector jQuery
        * @param { text } String Message of alert
        */
        ,   setSpinner: function( selector, text ){
                text || (text = '');
                if ( !selector ) return;

                var $spinner = $(selector).find( '.wrapper-spinner' ).length ? $(selector).find( '.wrapper-spinner' ) : $('<div class="wrapper-spinner">');

                $spinner.html('<div class="inner-spinner"></div>');
                if( text.length ){
                    $spinner.find( '> .inner-spinner' ).prepend( '<p>'+ text +'</p>' );
                }

                // attach the spinner to the selector
                $spinner.appendTo( selector );

                $spinner.each(function(index, elm) {

                    var $parent = $(elm).parent();
                    var parentWidth = $parent.outerWidth(true);
                    var parentHeight = $parent.outerHeight(true);

                    $(elm).css({
                            'display': 'block',
                            'position': 'absolute',
                            'top': '0px',
                            'left': '0px',
                            'width': parentWidth,
                            'min-height': '30px',
                            'height': '100%',
                            'z-index': '1006'
                          }).find('.inner-spinner')
                              .css({
                                'display': 'block',
                                'position': 'absolute',
                                'top': '50%',
                                'left': '50%',
                                'margin-left': function (dim) {
                                    return '-'+ ( $(this).outerWidth(true) / 2 ) +'px';
                                },
                                'margin-top': function (dim) {
                                    return '-'+ ( $(this).outerHeight(true) / 2 ) +'px';
                                }
                              })
                            .end().parent()
                                  .css({
                                        'position': function (indx, pos) {

                                            var posUp = pos;
                                            if( posUp == 'static' ) posUp = 'relative';
                                            return posUp;
                                        },
                                        'min-height': function (dim) {
                                            return $(elm).css('min-height');
                                        }
                                  });
                });
            }

        /**
        * Removes the loading spinner and trigger a callback
        * @param { time } Integer timeout
        * @param { callback } Function
        * @param { wrap } String|Object wrapper jQuery element
        * @return { type } return description
        *
        */
        ,   removeSpinner: function( options ){

                options || (options = {});

                var defaults = {
                    'time': 0,
                    'callback': null,
                    'wrap': 'body',
                    'direct': false
                }, settings = {};

                settings = $.extend({}, defaults, options);

                var selector = (settings.direct && settings.wrap) ? '> .wrapper-spinner' : '.wrapper-spinner',
                    $selector = null;

                //Remove spinner of parent element if wrap is passed
                if( $.prototype.isPrototypeOf(settings.wrap) ){
                    $selector = settings.wrap.find( selector );

                }else if( settings.wrap ){
                    $selector = $( settings.wrap ).find( selector );
                }else{
                    $selector = $( selector );
                }

                setTimeout( function(){

                    $selector.remove();
                    if( ({}).toString.call(settings.callback).slice(8,-1) === 'Function' )
                        settings.callback.call();

                }, settings.time );

                return;
            }

        /**
        * convierte por el momento links de youtube a url embed
        * @param { String } url video
        * @return { String } url video embed
        */
        ,   convertVideoEmbed: function( urlVideo, type ) {
                urlVideo = this.trim(urlVideo);
                type || (type = 'default');
                var isVideo = false;

                if( !this.isUrl(urlVideo) ){
                    return '';
                }

                var patt = null;
                var convertVideo = {
                    'youtube' : function(type) {
                        patt = /watch\?v\=/gi;

                        switch( type.toLowerCase() ) {
                            case 'videoid':
                                patt = /^(http[s]?:\/\/(www\.)?|ftp:\/\/(www\.)?|www\.){1}youtube\.com\/(watch\?v=|v\/|embed\/)/i;
                            break;

                            case 'watch':
                                patt = /(v\/|u\/\w\/|embed\/|\&v=)/gi;
                            break;

                            case 'embed':
                                patt || (patt = patt);
                            break;

                            default: patt = ''; break;
                        }

                        var typeEmbed = {
                            'embed': 'embed/',
                            'swfobject': 'v/',
                            'videoid': '',
                            'default': 'embed/',
                            'watch': 'watch?v='
                        };

                        urlVideo = urlVideo.replace( patt, typeEmbed[type] );
                    },
                    'youtu.be' : function (type) {
                        patt = /^http[s]?:\/\/youtu\.be\/([\w]+)/gi;

                        switch( type.toLowerCase() ) {
                            case 'videoid':
                                patt = /^(http[s]?:\/\/youtu\.be\/)/gi;
                            break;

                            case 'embed':
                                patt || (patt = patt);
                            break;

                            default: patt = ''; break;
                        }

                        var typeEmbed = {
                            'embed': 'https://www.youtube.com/embed/$1',
                            'swfobject': 'https://www.youtube.com/v/$1',
                            'videoid': '',
                            'default': 'https://www.youtube.com/embed/$1',
                            'watch': 'https://www.youtube.com/watch?v=$1'
                        };

                        urlVideo = urlVideo.replace( patt, typeEmbed[type] );
                    },
                    'vimeo' : function(type) {},
                    'default': function (type) { /*urlVideo = false;*/ }
                };

                $.each(convertVideo, function(index, value) {

                    if( urlVideo.search(index) !== -1 ){
                        convertVideo[index](type);
                        isVideo = true;
                    }
                });

                if( !isVideo ){
                    convertVideo['default'](type);
                }

                return urlVideo;
            }
        /**
        * formatear fecha a lenguaje humano
        * @param { Object | String } date
        * @return { String } date formate
        *
        */
        ,   formatDateSpanish: function( fecha, mark ){

                // var reg = /^\d{4}\-\d{2}\-\d{2}\s\d{2}\:\d{2}:\d{2}$/;
                //  reg.test( fecha );

                if( typeof mark == 'undefined' )
                    mark = false;

                var dayNames = [
                    "Domingo", "Lunes", "Martes", "Miercoles", "Jueves", "Viernes", "Sabado"
                ],
                monthNames = [
                    "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"
                ]

                if( ! fecha instanceof Date )
                    return false;

                var curr_date = fecha.getDate();
                var curr_month = fecha.getMonth();
                var curr_year = fecha.getFullYear();

                var strReturn = monthNames[ curr_month ]+' '+curr_date+' de '+curr_year;

                if( mark ){

                    var date_day = curr_date,
                        date_month = curr_month+1,
                        date_year = curr_year;

                    if( date_day.length == 1 )
                        date_day = '0'+date_day;

                    if( date_month.length == 1 )
                        date_month = '0'+date_month;

                    strReturn = date_year+'-'+date_month+'-'+date_day;
                }

                return strReturn;
            }

        /**
        * Build URI with route and base url
        */
        ,   urlFull: function ( route ){

            if( !this.isUrl(document.url) || this.isUrl(route)  )
                return route;

            route || (route = '');
            var patt = /^\//;
            patt.test(route) || (route = '/'+route);

            return document.url + route;
        }

         /**
        * Build URI with route and base url
        */
        ,   urlPlatform: function ( route ){

            if( !this.isUrl(document.url) || this.isUrl(route)  )
                return route;

            route || (route = '');
            var patt = /^\//;
            patt.test(route) || (route = '/'+route);

            return document.platform + route;
        }

        /**
        * Show Alert box
        * @param Object options
        */
        ,   showAlertBox: function ( options ) {

                options || (options = {});

                var defaults = {
                    'title': false,
                    'text': '',
                    'wrapper': 'body',
                    'type': '',
                    'close': true,
                    'closeTime': 0,
                    'speedOpen': 'slow',
                    'speedClose': 'slow'
                }, settings = {};

                settings = $.extend({}, defaults, options);

                new PNotify({
                    title: settings.title,
                    text: settings.text,
                    type: settings.type,
                    hide: settings.close,
                    styling: 'bootstrap3',
                    onShow: function (e, notice) {
                        setTimeout(notice.remove, settings.closeTime);
                    }
                });
        }

        /**
        * Anchor with animation
        * @param Object options
        */
        ,   anchorJumpTo: function ( options ) {

                options || (options = {});

                var defaults = {
                    'parentDelegate': 'body',
                    'anchorLink': '',
                    'duration': 500,
                    'easing': 'swing',
                    'complete': null,
                    'gutter': 0
                }, settings = {};

                settings = $.extend({}, defaults, options);
                var $parentDeleg = '';

                if( $.prototype.isPrototypeOf(settings.parentDelegate) ){
                    $parentDeleg = settings.parentDelegate;
                }else{
                    $parentDeleg = $( settings.parentDelegate );
                }

                $parentDeleg.on('click', settings.anchorLink, function(event) {
                    event.preventDefault();
                    // event.stopPropagation();
                    $target = $( $(this).attr("href") );

                    if (navigator.userAgent.match(/(iPod|iPhone|iPad|Android)/)) {
                        window.scrollTo(0, $target.offset().top + settings.gutter) // first value for left offset, second value for top offset
                    }else{

                        $("html, body").animate({
                            scrollTop: ( $target.offset().top + settings.gutter ) + "px"
                        }, {
                            duration: settings.duration,
                            easing: settings.easing,
                            complete: settings.complete
                        });
                    }
                });
        }

        /**
        * Parse String True or false to Boolean value
        * @param String str
        */
        ,   strToBool: function (str) {

            return (/^(true|1)$/i).test( str.toString() );
        }

        /**
        * Removes html tags
        * @param String str
        */
        ,   stripTags: function (str, tags) {

            tags || (tags = 'a-z0-9');
            if( str === null || str === undefined)
                return str;

            // var pattern = /(<\?[a-z]*(\s[^>]*)?\?(>|$)|<!\[[a-z]*\[|\]\]>|<!DOCTYPE[^>]*?(>|$)|<\!\-\-[\s\S]*?(\-\->|$)|<[a-z\?\!\/]([a-z0-9\_\:\.])*(\s[^>]*)?(>|$))/gi;

            var pattern = new RegExp('(<\\?['+tags+']*(\\s[^>]*)?\\?(>|$)|<!\\[['+tags+']*\\[|\\]\\]>|<!DOCTYPE[^>]*?(>|$)|<\\!\\-\\-[\\s\\S]*?(\\-\\->|$)|<['+tags+'\\?\\!\\/](['+tags+'\\_\\:\\.])*(\\s[^>]*)?(>|$))', 'gi');

            return str.replace(pattern, "");
        }

        /**
        * Removes html tags
        * @param String str
        */
        ,   strToNickname: function (str, prefix) {
            prefix || (prefix = '@');

            return prefix + str;
        }

        /**
        * link show more
        * @param Object options
        */
        ,   showMore: function ( options ) {

            options || (options = {});

            var defaults = {
                'parentDelegate': document,
                'container': '.container-more',
                'maxlen': 150,
                'toggle': false

            }, settings = {};

            settings = $.extend({}, defaults, options);
            var $container = '',
                $parentDeleg = '',
                $wrapperMore = '',
                fullContent = '',
                trunk = '';

            if( $.prototype.isPrototypeOf(settings.container) ){
                $container = settings.container;
            }else{
                $container = $( settings.container );
            }

            if( $container.find( '.wrapper-more' ).length ) return;

            $container.wrapInner('<div class="wrapper-more"></div>');
            $wrapperMore = $container.find( '.wrapper-more' );

            var $moreLink = $('<a href="#" class="link-more">').text('Ver más');
            var $lessLink = $('<a href="#" class="link-less">').text('Ver menos');

            $moreLink.appendTo( $container );
            $lessLink.appendTo( $container );

            fullContent  = $wrapperMore.html();

            if( $wrapperMore.text().length > settings.maxlen ){

                trunk = $wrapperMore.text().slice(0, settings.maxlen) + "...";
                $wrapperMore.text( trunk );
            }

            $moreLink.click(function (event) {
                event.stopPropagation();
                event.preventDefault();
                $wrapperMore.html( fullContent );
                $moreLink.hide();
                $lessLink.show();
            });

            $lessLink.click(function (event) {
                event.stopPropagation();
                event.preventDefault();
                $wrapperMore.text( trunk );
                $moreLink.show();
                $lessLink.hide();
            });

            if ( $wrapperMore.text().length < settings.maxlen ) {

                $moreLink.hide();
                $lessLink.hide();
                return;
            }

            $moreLink.show();
            $lessLink.hide();
        }
        /**
        * link show more
        * @param Object options
        */
        ,   getCsrf: function () {

            var csrf = {};

            return csrf = {
                getCookie: function (name) {
                    var cookieValue = null;
                    if (document.cookie && document.cookie != '') {
                        var cookies = document.cookie.split(';');
                        for (var i = 0; i < cookies.length; i++) {
                            var cookie = jQuery.trim(cookies[i]);
                            // Does this cookie string begin with the name we want?
                            if (cookie.substring(0, name.length + 1) == (name + '=')) {
                                cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
                                break;
                            }
                        }
                    }
                    return cookieValue;
                },
                sameOrigin: function (url) {
                    // url could be relative or scheme relative or absolute
                    var host = document.location.host; // host + port
                    var protocol = document.location.protocol;
                    var sr_origin = '//' + host;
                    var origin = protocol + sr_origin;
                    // Allow absolute or scheme relative URLs to same origin
                    return (url == origin || url.slice(0, origin.length + 1) == origin + '/') ||
                        (url == sr_origin || url.slice(0, sr_origin.length + 1) == sr_origin + '/') ||
                        // or any other URL that isn't scheme relative or absolute i.e relative.
                        !(/^(\/\/|http:|https:).*/.test(url));
                },
                safeMethod: function(method) {
                    return (/^(GET|HEAD|OPTIONS|TRACE)$/.test(method));
                }
            };
        }

        /**
        * Check session app
        * @param { redirect } the boolean to action redirect
        */
        ,   checkSession: function (redirect) {
            redirect = redirect === undefined ? true : redirect;
            var login_tp = $('meta[name="login-tp"]').attr('content');

            if(parseInt(login_tp) === 1){
                return true;
            }

            if(redirect === true){
                this.redirect();
            }
            return false;
        }

        /**
        * get platform stata
        * @param String state
        */
        ,   getState: function( state ) {

            switch (state) {
                case 'progress': return 1;
                case 'review': return 2;
                case 'cancelled': return 3;
                case 'live': return 4;
                case 'correction': return 5;
                case 'confirm': return 6;
                case 'confirmed': return 7;
                case 'active': return 8;
                case 'inactive': return 9;
                case 'feedback': return 10;
                case 'complete': return 11;
                case 'qualified': return 12;
                case 'removed': return 13;
                case 'pending': return 14;
                case 'evaluated': return 15;
                case 'closed': return 16;
                default: return 'Not state identified';
            }
        }
        /**
        * get platform stata
        * @param String orientation
        */
        ,   getOrientation: function( orientation ) {

            switch (orientation) {
                case 'internal': return 1;
                case 'external': return 2;
                default: return 'Not orientation identified';
            }
        }

        /**
        * get param (Default values)
        */
        ,   dv: function(  ) {

            return {
                'avatar': 'http://static.tuproyecto.com/images/svg/no-user-image.svg'
            }
        }

        /**
        * reload social buttons share
        */
        ,   renderSocialBtns: function () {
            // Render twitter button share
            if( window.twttr && window.twttr.widgets ){
                window.twttr.widgets.load();
            }
            // Render facebook button share
            if( window.FB && window.FB.XFBML ){
                window.FB.XFBML.parse();
            }
            // Render linkedin button share
            if( window.IN && typeof(window.IN.parse) == 'function' ){
                window.IN.parse();
            }
        }

        /**
        * set max length in a string
        * @param String str
        * @param Number maxlength
        */
        ,   maxLen: function (str, maxlength, strCont) {

            if ( ({}).toString.call(str).slice(8,-1) !== 'String' )
                return false

            maxlength || (maxlength = str.length);
            strCont || (strCont = '...');

            var strTrunk = str.slice(0, maxlength);

            if( str.length != strTrunk.length ) {
                strTrunk += '...';
            }

            return strTrunk;
        }

        /**
        * validate type file of attached
        * @param Numeric cod_type_attached
        */
        ,   codInDoc: function (cod_type_attached) {

            var inDoc = _.findIndex(window._tp.inDocs, function (value, index, list) {

                var typeFile = _.findKey(window._tp.getTypeAttached, function (v, k, o) {
                    return v == cod_type_attached;
                });

                return typeFile == value;
            });

            return inDoc;
        }

        /**
        * Format time
        * @param Numeric timeInSeconds
        */
        ,   formatTime: function (timeInSeconds) {

            var sec_numb = parseInt(timeInSeconds);
            var hours = Math.floor(sec_numb / 3600);
            var minutes = Math.floor((sec_numb - (hours * 3600)) / 60) + hours * 60;
            var seconds = sec_numb - (hours * 3600) - (minutes * 60);

            if (seconds < 10) { seconds = "0" + seconds; }
            return minutes + ':' + seconds;
        }

        /**
        * get cookies
        * @param String name
        */
        ,   getCookie: function (name) {
            var cookieValue = null;
            if (document.cookie && document.cookie != '') {
                var cookies = document.cookie.split(';');
                for (var i = 0; i < cookies.length; i++) {
                    var cookie = jQuery.trim(cookies[i]);
                    // Does this cookie string begin with the name we want?
                    if (cookie.substring(0, name.length + 1) == (name + '=')) {
                        cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
                        break;
                    }
                }
            }
            return cookieValue;
        }

        /**
        * get cookies as object
        * @param String name
        */
        ,   parseCookies: function (cookies) {
            cookies || (cookies = document.cookie);

            var list = {};

            cookies && cookies.split(';').forEach(function( cookie ) {
                var parts = cookie.split('=');
                list[parts.shift().trim()] = decodeURI(parts.join('='));
            });

            return list;
        }

        /**
        * Display the DataTables interface in Spanish
        */
        ,   dataTableES: function (){
            return {
                "sProcessing":     "<div class=\"overlay\"><i class=\"fa fa-refresh fa-spin\"></i></div>",
                "sLengthMenu":     "Mostrar _MENU_ registros",
                "sZeroRecords":    "No se encontraron resultados",
                "sEmptyTable":     "Ningún dato disponible en esta tabla",
                "sInfo":           "Mostrando registros del _START_ al _END_ de un total de _TOTAL_ registros",
                "sInfoEmpty":      "Mostrando registros del 0 al 0 de un total de 0 registros",
                "sInfoFiltered":   "(filtrado de un total de _MAX_ registros)",
                "sInfoPostFix":    "",
                "sSearch":         "Buscar:",
                "sUrl":            "",
                "sInfoThousands":  ",",
                "sLoadingRecords": "Cargando...",
                "oPaginate": {
                    "sFirst":    "Primero",
                    "sLast":     "Último",
                    "sNext":     "Siguiente",
                    "sPrevious": "Anterior"
                },
                "oAria": {
                    "sSortAscending":  ": Activar para ordenar la columna de manera ascendente",
                    "sSortDescending": ": Activar para ordenar la columna de manera descendente"
                }
            }
        }
        /**
        * alert dialog
        * @param options Object
        */
        ,   alertDialog: function (options) {
            options || (options = {});

            var defaults = {
                title: false,
                text: ''
            };
            var settings = $.extend({}, defaults, options);

            new PNotify({
                title: settings.title,
                text: settings.text,
                icon: 'glyphicon glyphicon-info-sign',
                hide: false,
                type: 'info',
                confirm: {
                    confirm: true,
                    buttons: [{
                        text: 'Ok',
                        addClass: 'btn-default',
                        click: function(notice) {
                            notice.remove();
                        }
                    },
                    null]
                },
                buttons: {
                    closer: false,
                    sticker: false
                },
                history: {
                    history: false
                },
                addclass: 'stack-modal',
                styling: 'bootstrap3',
                stack: {'dir1': 'down', 'dir2': 'right', 'modal': false, 'overlay_close': true}
            });
        }

        /**
        * confirm dialog
        * @param options Object
        */
        ,   confirmDialog: function (options) {
            options || (options = {});

            var defaults = {
                title: false,
                text: '',
                onConfirm: function () {},
                onCancel: function () {}
            };
            var settings = $.extend({}, defaults, options);

            (new PNotify({
                title: settings.title,
                text: settings.text,
                icon: 'glyphicon glyphicon-question-sign',
                hide: false,
                type: 'info',
                confirm: {
                    confirm: true
                },
                buttons: {
                    closer: false,
                    sticker: false
                },
                history: {
                    history: false
                },
                addclass: 'stack-modal',
                styling: 'bootstrap3',
                stack: {'dir1': 'down', 'dir2': 'right', 'modal': false, 'overlay_close': true}

            })).get().on('pnotify.confirm', function(notice) {
                settings.onConfirm.call(null, notice, true);
            }).on('pnotify.cancel', function(notice) {
                settings.onCancel.call(null, notice, false);
            });
        }

        /**
        * prompt dialog
        * @param options Object
        */
        ,   promptDialog: function (options) {
            options || (options = {});

            var defaults = {
                title: false,
                text: '',
                prompt_default: '',
                onConfirm: function () {},
                onCancel: function () {}
            };
            var settings = $.extend({}, defaults, options);

            (new PNotify({
                title: settings.title,
                text: settings.text,
                icon: 'glyphicon glyphicon-question-sign',
                hide: false,
                type: 'info',
                confirm: {
                    prompt: true,
                    prompt_default: settings.prompt_default
                },
                buttons: {
                    closer: false,
                    sticker: false
                },
                history: {
                    history: false
                },
                addclass: 'stack-modal',
                styling: 'bootstrap3',
                stack: {'dir1': 'down', 'dir2': 'right', 'modal': false, 'overlay_close': true}

            })).get().on('pnotify.confirm', function(e, notice, val) {
                settings.onConfirm.call(null, notice, val)
            }).on('pnotify.cancel', function(e, notice) {
                settings.onCancel.call(null, notice);
            });
        }
    };

    return Misc;

}));

(function () {

    var laroute = (function () {

        var routes = {

            absolute: false,
            rootUrl: 'http://localhost',
            routes : [{"host":null,"methods":["GET","HEAD"],"uri":"login","name":"login","action":"App\Http\Controllers\Auth\LoginController@showLoginForm"},{"host":null,"methods":["POST"],"uri":"login","name":null,"action":"App\Http\Controllers\Auth\LoginController@login"},{"host":null,"methods":["GET","HEAD"],"uri":"logout","name":"auth.logout","action":"App\Http\Controllers\Auth\LoginController@logout"},{"host":null,"methods":["GET","HEAD"],"uri":"\/","name":"dashboard","action":"App\Http\Controllers\HomeController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"valid","name":"usuario.valid.email","action":"App\Http\Controllers\UsuarioController@verifyEmail"},{"host":null,"methods":["GET","HEAD"],"uri":"validIdent","name":"usuario.valid.identification","action":"App\Http\Controllers\UsuarioController@verifyIdentification"},{"host":null,"methods":["GET","HEAD"],"uri":"usuario\/search","name":"usuario.search","action":"App\Http\Controllers\UsuarioController@search"},{"host":null,"methods":["GET","HEAD"],"uri":"usuario\/searchEntities","name":"usuario.searchEntities","action":"App\Http\Controllers\UsuarioController@searchEntities"},{"host":null,"methods":["GET","HEAD"],"uri":"usuario\/unlinkEntities","name":"usuario.unlinkEntities","action":"App\Http\Controllers\UsuarioController@unlinkEntities"},{"host":null,"methods":["GET","HEAD"],"uri":"usuario\/exportar","name":"usuario.exportar","action":"App\Http\Controllers\UsuarioController@exportar"},{"host":null,"methods":["GET","HEAD"],"uri":"usuario\/detail\/{user}","name":"usuario.detail","action":"App\Http\Controllers\UsuarioController@userDetail"},{"host":null,"methods":["GET","HEAD"],"uri":"usuario\/profesion","name":"usuario.profesion.index","action":"App\Http\Controllers\ProfesionPersonaController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"usuario\/profesion\/create","name":"usuario.profesion.create","action":"App\Http\Controllers\ProfesionPersonaController@create"},{"host":null,"methods":["POST"],"uri":"usuario\/profesion","name":"usuario.profesion.store","action":"App\Http\Controllers\ProfesionPersonaController@store"},{"host":null,"methods":["GET","HEAD"],"uri":"usuario\/profesion\/{profesion}","name":"usuario.profesion.show","action":"App\Http\Controllers\ProfesionPersonaController@show"},{"host":null,"methods":["GET","HEAD"],"uri":"usuario\/profesion\/{profesion}\/edit","name":"usuario.profesion.edit","action":"App\Http\Controllers\ProfesionPersonaController@edit"},{"host":null,"methods":["PUT","PATCH"],"uri":"usuario\/profesion\/{profesion}","name":"usuario.profesion.update","action":"App\Http\Controllers\ProfesionPersonaController@update"},{"host":null,"methods":["GET","HEAD"],"uri":"usuario\/ocupacion","name":"usuario.ocupacion.index","action":"App\Http\Controllers\OcupacionPersonaController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"usuario\/ocupacion\/create","name":"usuario.ocupacion.create","action":"App\Http\Controllers\OcupacionPersonaController@create"},{"host":null,"methods":["POST"],"uri":"usuario\/ocupacion","name":"usuario.ocupacion.store","action":"App\Http\Controllers\OcupacionPersonaController@store"},{"host":null,"methods":["GET","HEAD"],"uri":"usuario\/ocupacion\/{ocupacion}","name":"usuario.ocupacion.show","action":"App\Http\Controllers\OcupacionPersonaController@show"},{"host":null,"methods":["GET","HEAD"],"uri":"usuario\/ocupacion\/{ocupacion}\/edit","name":"usuario.ocupacion.edit","action":"App\Http\Controllers\OcupacionPersonaController@edit"},{"host":null,"methods":["PUT","PATCH"],"uri":"usuario\/ocupacion\/{ocupacion}","name":"usuario.ocupacion.update","action":"App\Http\Controllers\OcupacionPersonaController@update"},{"host":null,"methods":["GET","HEAD"],"uri":"usuario\/rol","name":"usuario.rol.index","action":"App\Http\Controllers\RolUsuarioController@index"},{"host":null,"methods":["POST"],"uri":"usuario\/rol","name":"usuario.rol.store","action":"App\Http\Controllers\RolUsuarioController@store"},{"host":null,"methods":["DELETE"],"uri":"usuario\/rol\/{rol}","name":"usuario.rol.destroy","action":"App\Http\Controllers\RolUsuarioController@destroy"},{"host":null,"methods":["GET","HEAD"],"uri":"usuario\/equipo","name":"usuario.equipo.index","action":"App\Http\Controllers\GrupoUsuarioController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"usuario\/equipo\/{equipo}","name":"usuario.equipo.show","action":"App\Http\Controllers\GrupoUsuarioController@show"},{"host":null,"methods":["GET","HEAD"],"uri":"usuario\/mentoria\/sectoreconomico","name":"usuario.mentoria.sectoreconomico.index","action":"App\Http\Controllers\SectorEconomicoController@index"},{"host":null,"methods":["POST"],"uri":"usuario\/mentoria\/sectoreconomico","name":"usuario.mentoria.sectoreconomico.store","action":"App\Http\Controllers\SectorEconomicoController@store"},{"host":null,"methods":["DELETE"],"uri":"usuario\/mentoria\/sectoreconomico\/{sectoreconomico}","name":"usuario.mentoria.sectoreconomico.destroy","action":"App\Http\Controllers\SectorEconomicoController@destroy"},{"host":null,"methods":["GET","HEAD"],"uri":"usuario\/mentoria\/especialidades","name":"usuario.mentoria.especialidades.index","action":"App\Http\Controllers\EspecialidadUsuarioController@index"},{"host":null,"methods":["POST"],"uri":"usuario\/mentoria\/especialidades","name":"usuario.mentoria.especialidades.store","action":"App\Http\Controllers\EspecialidadUsuarioController@store"},{"host":null,"methods":["DELETE"],"uri":"usuario\/mentoria\/especialidades\/{especialidade}","name":"usuario.mentoria.especialidades.destroy","action":"App\Http\Controllers\EspecialidadUsuarioController@destroy"},{"host":null,"methods":["GET","HEAD"],"uri":"usuario","name":"usuario.index","action":"App\Http\Controllers\UsuarioController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"usuario\/create","name":"usuario.create","action":"App\Http\Controllers\UsuarioController@create"},{"host":null,"methods":["POST"],"uri":"usuario","name":"usuario.store","action":"App\Http\Controllers\UsuarioController@store"},{"host":null,"methods":["GET","HEAD"],"uri":"usuario\/{usuario}","name":"usuario.show","action":"App\Http\Controllers\UsuarioController@show"},{"host":null,"methods":["GET","HEAD"],"uri":"rol\/usuario","name":"rol.usuario.index","action":"App\Http\Controllers\UsuarioRolController@index"},{"host":null,"methods":["POST"],"uri":"rol\/usuario","name":"rol.usuario.store","action":"App\Http\Controllers\UsuarioRolController@store"},{"host":null,"methods":["DELETE"],"uri":"rol\/usuario\/{usuario}","name":"rol.usuario.destroy","action":"App\Http\Controllers\UsuarioRolController@destroy"},{"host":null,"methods":["GET","HEAD"],"uri":"rol\/permiso","name":"rol.permiso.index","action":"App\Http\Controllers\PermisoModuloController@index"},{"host":null,"methods":["POST"],"uri":"rol\/permiso","name":"rol.permiso.store","action":"App\Http\Controllers\PermisoModuloController@store"},{"host":null,"methods":["DELETE"],"uri":"rol\/permiso\/{permiso}","name":"rol.permiso.destroy","action":"App\Http\Controllers\PermisoModuloController@destroy"},{"host":null,"methods":["GET","HEAD"],"uri":"rol","name":"rol.index","action":"App\Http\Controllers\RolController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"rol\/create","name":"rol.create","action":"App\Http\Controllers\RolController@create"},{"host":null,"methods":["POST"],"uri":"rol","name":"rol.store","action":"App\Http\Controllers\RolController@store"},{"host":null,"methods":["GET","HEAD"],"uri":"rol\/{rol}","name":"rol.show","action":"App\Http\Controllers\RolController@show"},{"host":null,"methods":["GET","HEAD"],"uri":"rol\/{rol}\/edit","name":"rol.edit","action":"App\Http\Controllers\RolController@edit"},{"host":null,"methods":["PUT","PATCH"],"uri":"rol\/{rol}","name":"rol.update","action":"App\Http\Controllers\RolController@update"},{"host":null,"methods":["GET","HEAD"],"uri":"comunidad\/categoria\/categories","name":"comunidad.categoria.categories","action":"App\Http\Controllers\CategoriaCanalController@categories"},{"host":null,"methods":["GET","HEAD"],"uri":"comunidad\/canal\/usuario","name":"comunidad.canal.usuario.index","action":"App\Http\Controllers\CanalUsuarioController@index"},{"host":null,"methods":["POST"],"uri":"comunidad\/canal\/usuario","name":"comunidad.canal.usuario.store","action":"App\Http\Controllers\CanalUsuarioController@store"},{"host":null,"methods":["PUT","PATCH"],"uri":"comunidad\/canal\/usuario\/{usuario}","name":"comunidad.canal.usuario.update","action":"App\Http\Controllers\CanalUsuarioController@update"},{"host":null,"methods":["DELETE"],"uri":"comunidad\/canal\/usuario\/{usuario}","name":"comunidad.canal.usuario.destroy","action":"App\Http\Controllers\CanalUsuarioController@destroy"},{"host":null,"methods":["GET","HEAD"],"uri":"comunidad\/canal\/profesion","name":"comunidad.canal.profesion.index","action":"App\Http\Controllers\VinculoCanalController@index"},{"host":null,"methods":["POST"],"uri":"comunidad\/canal\/profesion","name":"comunidad.canal.profesion.store","action":"App\Http\Controllers\VinculoCanalController@store"},{"host":null,"methods":["DELETE"],"uri":"comunidad\/canal\/profesion\/{profesion}","name":"comunidad.canal.profesion.destroy","action":"App\Http\Controllers\VinculoCanalController@destroy"},{"host":null,"methods":["GET","HEAD"],"uri":"comunidad\/categoria","name":"comunidad.categoria.index","action":"App\Http\Controllers\CategoriaCanalController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"comunidad\/categoria\/create","name":"comunidad.categoria.create","action":"App\Http\Controllers\CategoriaCanalController@create"},{"host":null,"methods":["POST"],"uri":"comunidad\/categoria","name":"comunidad.categoria.store","action":"App\Http\Controllers\CategoriaCanalController@store"},{"host":null,"methods":["GET","HEAD"],"uri":"comunidad\/categoria\/{categorium}","name":"comunidad.categoria.show","action":"App\Http\Controllers\CategoriaCanalController@show"},{"host":null,"methods":["GET","HEAD"],"uri":"comunidad\/categoria\/{categorium}\/edit","name":"comunidad.categoria.edit","action":"App\Http\Controllers\CategoriaCanalController@edit"},{"host":null,"methods":["PUT","PATCH"],"uri":"comunidad\/categoria\/{categorium}","name":"comunidad.categoria.update","action":"App\Http\Controllers\CategoriaCanalController@update"},{"host":null,"methods":["GET","HEAD"],"uri":"comunidad\/canal","name":"comunidad.canal.index","action":"App\Http\Controllers\CanalController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"comunidad\/canal\/create","name":"comunidad.canal.create","action":"App\Http\Controllers\CanalController@create"},{"host":null,"methods":["POST"],"uri":"comunidad\/canal","name":"comunidad.canal.store","action":"App\Http\Controllers\CanalController@store"},{"host":null,"methods":["GET","HEAD"],"uri":"comunidad\/canal\/{canal}","name":"comunidad.canal.show","action":"App\Http\Controllers\CanalController@show"},{"host":null,"methods":["GET","HEAD"],"uri":"comunidad\/canal\/{canal}\/edit","name":"comunidad.canal.edit","action":"App\Http\Controllers\CanalController@edit"},{"host":null,"methods":["PUT","PATCH"],"uri":"comunidad\/canal\/{canal}","name":"comunidad.canal.update","action":"App\Http\Controllers\CanalController@update"},{"host":null,"methods":["GET","HEAD"],"uri":"comunidad\/publicacion","name":"comunidad.publicacion.index","action":"App\Http\Controllers\PublicacionCotroller@index"},{"host":null,"methods":["POST"],"uri":"comunidad\/publicacion","name":"comunidad.publicacion.store","action":"App\Http\Controllers\PublicacionCotroller@store"},{"host":null,"methods":["GET","HEAD"],"uri":"mentoria\/mentores","name":"mentoria.mentores.index","action":"App\Http\Controllers\MentorController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"mentoria\/mentores\/{mentore}","name":"mentoria.mentores.show","action":"App\Http\Controllers\MentorController@show"},{"host":null,"methods":["PUT","PATCH"],"uri":"mentoria\/mentores\/{mentore}","name":"mentoria.mentores.update","action":"App\Http\Controllers\MentorController@update"},{"host":null,"methods":["GET","HEAD"],"uri":"mentoria\/mentorprofile","name":"mentoria.mentorprofile.index","action":"App\Http\Controllers\ProfileMentorController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"mentoria\/mentorprofile\/{mentorprofile}","name":"mentoria.mentorprofile.show","action":"App\Http\Controllers\ProfileMentorController@show"},{"host":null,"methods":["PUT","PATCH"],"uri":"mentoria\/mentorprofile\/{mentorprofile}","name":"mentoria.mentorprofile.update","action":"App\Http\Controllers\ProfileMentorController@update"},{"host":null,"methods":["GET","HEAD"],"uri":"mentoria\/discusion","name":"mentoria.discusion.index","action":"App\Http\Controllers\DiscusionMentoriaController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"mentoria\/enviarterminosmentor\/{usuario}","name":"mentoria.terminos.enviar","action":"App\Http\Controllers\ProfileMentorController@sendMentorTerms"},{"host":null,"methods":["GET","HEAD"],"uri":"mentoria","name":"mentoria.index","action":"App\Http\Controllers\AsesoriaController@index"},{"host":null,"methods":["POST"],"uri":"mentoria","name":"mentoria.store","action":"App\Http\Controllers\AsesoriaController@store"},{"host":null,"methods":["GET","HEAD"],"uri":"mentoria\/{mentorium}","name":"mentoria.show","action":"App\Http\Controllers\AsesoriaController@show"},{"host":null,"methods":["DELETE"],"uri":"mentoria\/{mentorium}","name":"mentoria.destroy","action":"App\Http\Controllers\AsesoriaController@destroy"},{"host":null,"methods":["GET","HEAD"],"uri":"convocatoria\/search","name":"convocatoria.search","action":"App\Http\Controllers\ConvocatoriaController@search"},{"host":null,"methods":["GET","HEAD"],"uri":"convocatoria\/fase\/documentador\/exportar\/{register}","name":"convocatoria.fase.documentador.exportar","action":"App\Http\Controllers\DocumentadorController@exportar"},{"host":null,"methods":["GET","HEAD"],"uri":"convocatoria\/fase\/documentador","name":"convocatoria.fase.documentador.index","action":"App\Http\Controllers\DocumentadorController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"convocatoria\/fase\/documentador\/{documentador}","name":"convocatoria.fase.documentador.show","action":"App\Http\Controllers\DocumentadorController@show"},{"host":null,"methods":["PUT","PATCH"],"uri":"convocatoria\/fase\/documentador\/{documentador}","name":"convocatoria.fase.documentador.update","action":"App\Http\Controllers\DocumentadorController@update"},{"host":null,"methods":["GET","HEAD"],"uri":"convocatoria\/fase\/compromiso","name":"convocatoria.fase.compromiso.index","action":"App\Http\Controllers\CartaCompromisoController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"convocatoria\/fase\/compromiso\/{compromiso}","name":"convocatoria.fase.compromiso.show","action":"App\Http\Controllers\CartaCompromisoController@show"},{"host":null,"methods":["PUT","PATCH"],"uri":"convocatoria\/fase\/compromiso\/{compromiso}","name":"convocatoria.fase.compromiso.update","action":"App\Http\Controllers\CartaCompromisoController@update"},{"host":null,"methods":["POST"],"uri":"convocatoria\/fase\/orden","name":"convocatoria.fase.orden","action":"App\Http\Controllers\FaseController@order"},{"host":null,"methods":["POST"],"uri":"convocatoria\/fase\/orderAdjuntoFase","name":"convocatoria.fase.orderAdjuntoFase","action":"App\Http\Controllers\FaseController@orderAdjuntoFase"},{"host":null,"methods":["GET","HEAD"],"uri":"convocatoria\/fase\/notificacion\/{usuario}","name":"convocatoria.fase.notificacion","action":"App\Http\Controllers\FaseUsuarioController@notification"},{"host":null,"methods":["GET","HEAD"],"uri":"convocatoria\/fase\/recurso","name":"convocatoria.fase.recurso.index","action":"App\Http\Controllers\FaseRecursoController@index"},{"host":null,"methods":["POST"],"uri":"convocatoria\/fase\/recurso","name":"convocatoria.fase.recurso.store","action":"App\Http\Controllers\FaseRecursoController@store"},{"host":null,"methods":["PUT","PATCH"],"uri":"convocatoria\/fase\/recurso\/{recurso}","name":"convocatoria.fase.recurso.update","action":"App\Http\Controllers\FaseRecursoController@update"},{"host":null,"methods":["GET","HEAD"],"uri":"convocatoria\/fase","name":"convocatoria.fase.index","action":"App\Http\Controllers\FaseController@index"},{"host":null,"methods":["POST"],"uri":"convocatoria\/fase","name":"convocatoria.fase.store","action":"App\Http\Controllers\FaseController@store"},{"host":null,"methods":["PUT","PATCH"],"uri":"convocatoria\/fase\/{fase}","name":"convocatoria.fase.update","action":"App\Http\Controllers\FaseController@update"},{"host":null,"methods":["GET","HEAD"],"uri":"convocatoria\/usuario","name":"convocatoria.usuario.index","action":"App\Http\Controllers\FaseUsuarioController@index"},{"host":null,"methods":["POST"],"uri":"convocatoria\/usuario","name":"convocatoria.usuario.store","action":"App\Http\Controllers\FaseUsuarioController@store"},{"host":null,"methods":["PUT","PATCH"],"uri":"convocatoria\/usuario\/{usuario}","name":"convocatoria.usuario.update","action":"App\Http\Controllers\FaseUsuarioController@update"},{"host":null,"methods":["GET","HEAD"],"uri":"convocatoria\/reporte","name":"convocatoria.reporte.index","action":"App\Http\Controllers\Reportes\ConvocatoriaController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"convocatoria\/categoria","name":"convocatoria.categoria.index","action":"App\Http\Controllers\CategoriaProcesoController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"convocatoria\/categoria\/create","name":"convocatoria.categoria.create","action":"App\Http\Controllers\CategoriaProcesoController@create"},{"host":null,"methods":["POST"],"uri":"convocatoria\/categoria","name":"convocatoria.categoria.store","action":"App\Http\Controllers\CategoriaProcesoController@store"},{"host":null,"methods":["GET","HEAD"],"uri":"convocatoria\/categoria\/{categorium}","name":"convocatoria.categoria.show","action":"App\Http\Controllers\CategoriaProcesoController@show"},{"host":null,"methods":["GET","HEAD"],"uri":"convocatoria\/categoria\/{categorium}\/edit","name":"convocatoria.categoria.edit","action":"App\Http\Controllers\CategoriaProcesoController@edit"},{"host":null,"methods":["PUT","PATCH"],"uri":"convocatoria\/categoria\/{categorium}","name":"convocatoria.categoria.update","action":"App\Http\Controllers\CategoriaProcesoController@update"},{"host":null,"methods":["GET","HEAD"],"uri":"convocatoria\/convocatoriacategoria","name":"convocatoria.convocatoriacategoria.index","action":"App\Http\Controllers\ConvocatoriaCategoriaController@index"},{"host":null,"methods":["POST"],"uri":"convocatoria\/convocatoriacategoria","name":"convocatoria.convocatoriacategoria.store","action":"App\Http\Controllers\ConvocatoriaCategoriaController@store"},{"host":null,"methods":["DELETE"],"uri":"convocatoria\/convocatoriacategoria\/{convocatoriacategorium}","name":"convocatoria.convocatoriacategoria.destroy","action":"App\Http\Controllers\ConvocatoriaCategoriaController@destroy"},{"host":null,"methods":["GET","HEAD"],"uri":"convocatoria\/convocatoriaetapa","name":"convocatoria.convocatoriaetapa.index","action":"App\Http\Controllers\ConvocatoriaEtapaController@index"},{"host":null,"methods":["POST"],"uri":"convocatoria\/convocatoriaetapa","name":"convocatoria.convocatoriaetapa.store","action":"App\Http\Controllers\ConvocatoriaEtapaController@store"},{"host":null,"methods":["DELETE"],"uri":"convocatoria\/convocatoriaetapa\/{convocatoriaetapa}","name":"convocatoria.convocatoriaetapa.destroy","action":"App\Http\Controllers\ConvocatoriaEtapaController@destroy"},{"host":null,"methods":["GET","HEAD"],"uri":"convocatoria\/registro\/usuario","name":"convocatoria.registro.usuario.index","action":"App\Http\Controllers\RegistroConvocatoriaController@index"},{"host":null,"methods":["POST"],"uri":"convocatoria\/registro\/usuario","name":"convocatoria.registro.usuario.store","action":"App\Http\Controllers\RegistroConvocatoriaController@store"},{"host":null,"methods":["PUT","PATCH"],"uri":"convocatoria\/registro\/usuario\/{usuario}","name":"convocatoria.registro.usuario.update","action":"App\Http\Controllers\RegistroConvocatoriaController@update"},{"host":null,"methods":["GET","HEAD"],"uri":"convocatoria","name":"convocatoria.index","action":"App\Http\Controllers\ConvocatoriaController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"convocatoria\/create","name":"convocatoria.create","action":"App\Http\Controllers\ConvocatoriaController@create"},{"host":null,"methods":["POST"],"uri":"convocatoria","name":"convocatoria.store","action":"App\Http\Controllers\ConvocatoriaController@store"},{"host":null,"methods":["GET","HEAD"],"uri":"convocatoria\/{convocatorium}","name":"convocatoria.show","action":"App\Http\Controllers\ConvocatoriaController@show"},{"host":null,"methods":["GET","HEAD"],"uri":"convocatoria\/{convocatorium}\/edit","name":"convocatoria.edit","action":"App\Http\Controllers\ConvocatoriaController@edit"},{"host":null,"methods":["PUT","PATCH"],"uri":"convocatoria\/{convocatorium}","name":"convocatoria.update","action":"App\Http\Controllers\ConvocatoriaController@update"},{"host":null,"methods":["GET","HEAD"],"uri":"categoriaproducto","name":"categoriaproducto.index","action":"App\Http\Controllers\CategoriaProductoController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"resultadoevaluacion","name":"resultadoevaluacion.index","action":"App\Http\Controllers\ResultadoEvaluacionController@index"},{"host":null,"methods":["POST"],"uri":"institucion\/upload","name":"institucion.upload","action":"App\Http\Controllers\InstitucionController@upload"},{"host":null,"methods":["GET","HEAD"],"uri":"institucion\/attachment","name":"institucion.attachment","action":"App\Http\Controllers\InstitucionController@viewAttachment"},{"host":null,"methods":["DELETE"],"uri":"institucion\/deleteAttach\/{id}","name":"institucion.deleteAttach","action":"App\Http\Controllers\InstitucionController@deleteAttachment"},{"host":null,"methods":["GET","HEAD"],"uri":"institucion","name":"institucion.index","action":"App\Http\Controllers\InstitucionController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"institucion\/create","name":"institucion.create","action":"App\Http\Controllers\InstitucionController@create"},{"host":null,"methods":["POST"],"uri":"institucion","name":"institucion.store","action":"App\Http\Controllers\InstitucionController@store"},{"host":null,"methods":["GET","HEAD"],"uri":"institucion\/{institucion}","name":"institucion.show","action":"App\Http\Controllers\InstitucionController@show"},{"host":null,"methods":["GET","HEAD"],"uri":"institucion\/{institucion}\/edit","name":"institucion.edit","action":"App\Http\Controllers\InstitucionController@edit"},{"host":null,"methods":["PUT","PATCH"],"uri":"institucion\/{institucion}","name":"institucion.update","action":"App\Http\Controllers\InstitucionController@update"},{"host":null,"methods":["GET","HEAD"],"uri":"entidad\/search","name":"entidad.search","action":"App\Http\Controllers\EntidadController@search"},{"host":null,"methods":["GET","HEAD"],"uri":"entidad\/searchDataTable","name":"entidad.searchDatatable","action":"App\Http\Controllers\EntidadController@searchDataTable"},{"host":null,"methods":["GET","HEAD"],"uri":"entidad\/etapa","name":"entidad.etapa.index","action":"App\Http\Controllers\EtapaProyectoController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"entidad\/etapa\/create","name":"entidad.etapa.create","action":"App\Http\Controllers\EtapaProyectoController@create"},{"host":null,"methods":["POST"],"uri":"entidad\/etapa","name":"entidad.etapa.store","action":"App\Http\Controllers\EtapaProyectoController@store"},{"host":null,"methods":["GET","HEAD"],"uri":"entidad\/etapa\/{etapa}","name":"entidad.etapa.show","action":"App\Http\Controllers\EtapaProyectoController@show"},{"host":null,"methods":["GET","HEAD"],"uri":"entidad\/etapa\/{etapa}\/edit","name":"entidad.etapa.edit","action":"App\Http\Controllers\EtapaProyectoController@edit"},{"host":null,"methods":["PUT","PATCH"],"uri":"entidad\/etapa\/{etapa}","name":"entidad.etapa.update","action":"App\Http\Controllers\EtapaProyectoController@update"},{"host":null,"methods":["GET","HEAD"],"uri":"entidad\/industria","name":"entidad.industria.index","action":"App\Http\Controllers\CategoriaProyectoController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"entidad\/industria\/create","name":"entidad.industria.create","action":"App\Http\Controllers\CategoriaProyectoController@create"},{"host":null,"methods":["POST"],"uri":"entidad\/industria","name":"entidad.industria.store","action":"App\Http\Controllers\CategoriaProyectoController@store"},{"host":null,"methods":["GET","HEAD"],"uri":"entidad\/industria\/{industrium}","name":"entidad.industria.show","action":"App\Http\Controllers\CategoriaProyectoController@show"},{"host":null,"methods":["GET","HEAD"],"uri":"entidad\/industria\/{industrium}\/edit","name":"entidad.industria.edit","action":"App\Http\Controllers\CategoriaProyectoController@edit"},{"host":null,"methods":["PUT","PATCH"],"uri":"entidad\/industria\/{industrium}","name":"entidad.industria.update","action":"App\Http\Controllers\CategoriaProyectoController@update"},{"host":null,"methods":["GET","HEAD"],"uri":"entidad","name":"entidad.index","action":"App\Http\Controllers\EntidadController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"entidad\/create","name":"entidad.create","action":"App\Http\Controllers\EntidadController@create"},{"host":null,"methods":["POST"],"uri":"entidad","name":"entidad.store","action":"App\Http\Controllers\EntidadController@store"},{"host":null,"methods":["GET","HEAD"],"uri":"entidad\/{entidad}","name":"entidad.show","action":"App\Http\Controllers\EntidadController@show"},{"host":null,"methods":["GET","HEAD"],"uri":"entidad\/{entidad}\/edit","name":"entidad.edit","action":"App\Http\Controllers\EntidadController@edit"},{"host":null,"methods":["PUT","PATCH"],"uri":"entidad\/{entidad}","name":"entidad.update","action":"App\Http\Controllers\EntidadController@update"},{"host":null,"methods":["GET","HEAD"],"uri":"evaluacion\/emprendimiento","name":"evaluacion.emprendimiento","action":"App\Http\Controllers\EvaluacionEmprendimientoController@evaluations"},{"host":null,"methods":["GET","HEAD"],"uri":"evaluacion\/exportar","name":"evaluacion.exportar","action":"App\Http\Controllers\EvaluacionEmprendimientoController@exportar"},{"host":null,"methods":["GET","HEAD"],"uri":"evaluacion\/exportarevaluacion\/{purchase}","name":"evaluacion.exportarevaluacion","action":"App\Http\Controllers\EvaluacionEmprendimientoController@exportarEvaluacion"},{"host":null,"methods":["GET","HEAD"],"uri":"evaluacion\/asignacion","name":"evaluacion.asignacion.index","action":"App\Http\Controllers\AsignacionJuradoController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"evaluacion\/asignacion\/{asignacion}","name":"evaluacion.asignacion.show","action":"App\Http\Controllers\AsignacionJuradoController@show"},{"host":null,"methods":["GET","HEAD"],"uri":"evaluacion","name":"evaluacion.index","action":"App\Http\Controllers\EvaluacionEmprendimientoController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"evaluacion\/{evaluacion}","name":"evaluacion.show","action":"App\Http\Controllers\EvaluacionEmprendimientoController@show"},{"host":null,"methods":["GET","HEAD"],"uri":"curso\/search","name":"curso.search","action":"App\Http\Controllers\CursoController@search"},{"host":null,"methods":["POST"],"uri":"curso\/tema\/contenido\/orden","name":"curso.tema.contenido.orden","action":"App\Http\Controllers\ContenidoCursoController@order"},{"host":null,"methods":["GET","HEAD"],"uri":"curso\/tema\/contenido","name":"curso.tema.contenido.index","action":"App\Http\Controllers\ContenidoCursoController@index"},{"host":null,"methods":["POST"],"uri":"curso\/tema\/contenido","name":"curso.tema.contenido.store","action":"App\Http\Controllers\ContenidoCursoController@store"},{"host":null,"methods":["PUT","PATCH"],"uri":"curso\/tema\/contenido\/{contenido}","name":"curso.tema.contenido.update","action":"App\Http\Controllers\ContenidoCursoController@update"},{"host":null,"methods":["GET","HEAD"],"uri":"curso\/tema","name":"curso.tema.index","action":"App\Http\Controllers\TemaCursoController@index"},{"host":null,"methods":["POST"],"uri":"curso\/tema","name":"curso.tema.store","action":"App\Http\Controllers\TemaCursoController@store"},{"host":null,"methods":["PUT","PATCH"],"uri":"curso\/tema\/{tema}","name":"curso.tema.update","action":"App\Http\Controllers\TemaCursoController@update"},{"host":null,"methods":["GET","HEAD"],"uri":"curso","name":"curso.index","action":"App\Http\Controllers\CursoController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"curso\/create","name":"curso.create","action":"App\Http\Controllers\CursoController@create"},{"host":null,"methods":["POST"],"uri":"curso","name":"curso.store","action":"App\Http\Controllers\CursoController@store"},{"host":null,"methods":["GET","HEAD"],"uri":"curso\/{curso}","name":"curso.show","action":"App\Http\Controllers\CursoController@show"},{"host":null,"methods":["GET","HEAD"],"uri":"curso\/{curso}\/edit","name":"curso.edit","action":"App\Http\Controllers\CursoController@edit"},{"host":null,"methods":["PUT","PATCH"],"uri":"curso\/{curso}","name":"curso.update","action":"App\Http\Controllers\CursoController@update"},{"host":null,"methods":["GET","HEAD"],"uri":"contenido\/search","name":"contenido.search","action":"App\Http\Controllers\ContenidoController@search"},{"host":null,"methods":["GET","HEAD"],"uri":"contenido","name":"contenido.index","action":"App\Http\Controllers\ContenidoController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"contenido\/create","name":"contenido.create","action":"App\Http\Controllers\ContenidoController@create"},{"host":null,"methods":["POST"],"uri":"contenido","name":"contenido.store","action":"App\Http\Controllers\ContenidoController@store"},{"host":null,"methods":["GET","HEAD"],"uri":"contenido\/{contenido}","name":"contenido.show","action":"App\Http\Controllers\ContenidoController@show"},{"host":null,"methods":["GET","HEAD"],"uri":"contenido\/{contenido}\/edit","name":"contenido.edit","action":"App\Http\Controllers\ContenidoController@edit"},{"host":null,"methods":["PUT","PATCH"],"uri":"contenido\/{contenido}","name":"contenido.update","action":"App\Http\Controllers\ContenidoController@update"},{"host":null,"methods":["GET","HEAD"],"uri":"contenidocanal","name":"contenidocanal.index","action":"App\Http\Controllers\ContenidoCanalController@index"},{"host":null,"methods":["POST"],"uri":"contenidocanal","name":"contenidocanal.store","action":"App\Http\Controllers\ContenidoCanalController@store"},{"host":null,"methods":["DELETE"],"uri":"contenidocanal\/{contenidocanal}","name":"contenidocanal.destroy","action":"App\Http\Controllers\ContenidoCanalController@destroy"},{"host":null,"methods":["POST"],"uri":"file\/temp","name":"file.temp","action":"App\Http\Controllers\FileController@temp"},{"host":null,"methods":["POST"],"uri":"file\/crop","name":"file.crop","action":"App\Http\Controllers\FileController@crop"},{"host":null,"methods":["POST"],"uri":"file\/upload","name":"file.upload","action":"App\Http\Controllers\FileController@upload"},{"host":null,"methods":["POST"],"uri":"file\/course\/upload","name":"file.course","action":"App\Http\Controllers\FileController@uploadCourseAttachment"},{"host":null,"methods":["GET","HEAD"],"uri":"adjunto\/documentador","name":"adjunto.documentador.index","action":"App\Http\Controllers\AdjuntoDocumentadorController@index"},{"host":null,"methods":["POST"],"uri":"adjunto\/documentador","name":"adjunto.documentador.store","action":"App\Http\Controllers\AdjuntoDocumentadorController@store"},{"host":null,"methods":["GET","HEAD"],"uri":"adjunto\/usuario","name":"adjunto.usuario.index","action":"App\Http\Controllers\AdjuntoUsuarioController@index"},{"host":null,"methods":["POST"],"uri":"adjunto\/usuario","name":"adjunto.usuario.store","action":"App\Http\Controllers\AdjuntoUsuarioController@store"},{"host":null,"methods":["PUT","PATCH"],"uri":"adjunto\/usuario\/{usuario}","name":"adjunto.usuario.update","action":"App\Http\Controllers\AdjuntoUsuarioController@update"},{"host":null,"methods":["DELETE"],"uri":"adjunto\/usuario\/{usuario}","name":"adjunto.usuario.destroy","action":"App\Http\Controllers\AdjuntoUsuarioController@destroy"},{"host":null,"methods":["GET","HEAD"],"uri":"adjunto\/cursos","name":"adjunto.cursos.index","action":"App\Http\Controllers\AdjuntoCursosController@index"},{"host":null,"methods":["POST"],"uri":"adjunto\/cursos","name":"adjunto.cursos.store","action":"App\Http\Controllers\AdjuntoCursosController@store"},{"host":null,"methods":["PUT","PATCH"],"uri":"adjunto\/cursos\/{curso}","name":"adjunto.cursos.update","action":"App\Http\Controllers\AdjuntoCursosController@update"},{"host":null,"methods":["DELETE"],"uri":"adjunto\/cursos\/{curso}","name":"adjunto.cursos.destroy","action":"App\Http\Controllers\AdjuntoCursosController@destroy"},{"host":null,"methods":["GET","HEAD"],"uri":"adjuntos","name":"adjuntos.index","action":"App\Http\Controllers\AdjuntoConvocatoriaController@index"},{"host":null,"methods":["POST"],"uri":"adjuntos","name":"adjuntos.store","action":"App\Http\Controllers\AdjuntoConvocatoriaController@store"},{"host":null,"methods":["PUT","PATCH"],"uri":"adjuntos\/{adjunto}","name":"adjuntos.update","action":"App\Http\Controllers\AdjuntoConvocatoriaController@update"},{"host":null,"methods":["DELETE"],"uri":"adjuntos\/{adjunto}","name":"adjuntos.destroy","action":"App\Http\Controllers\AdjuntoConvocatoriaController@destroy"},{"host":null,"methods":["GET","HEAD"],"uri":"marketplace\/transacciones\/acuerdo\/exportar\/{acuerdo}","name":"marketplace.transacciones.acuerdo.exportar","action":"App\Http\Controllers\AcuerdoCompraController@exportar"},{"host":null,"methods":["GET","HEAD"],"uri":"marketplace\/transacciones\/acuerdo\/actividad","name":"marketplace.transacciones.acuerdo.actividad.index","action":"App\Http\Controllers\ActividadAcuerdoController@index"},{"host":null,"methods":["POST"],"uri":"marketplace\/transacciones\/acuerdo\/actividad","name":"marketplace.transacciones.acuerdo.actividad.store","action":"App\Http\Controllers\ActividadAcuerdoController@store"},{"host":null,"methods":["PUT","PATCH"],"uri":"marketplace\/transacciones\/acuerdo\/actividad\/{actividad}","name":"marketplace.transacciones.acuerdo.actividad.update","action":"App\Http\Controllers\ActividadAcuerdoController@update"},{"host":null,"methods":["DELETE"],"uri":"marketplace\/transacciones\/acuerdo\/actividad\/{actividad}","name":"marketplace.transacciones.acuerdo.actividad.destroy","action":"App\Http\Controllers\ActividadAcuerdoController@destroy"},{"host":null,"methods":["GET","HEAD"],"uri":"marketplace\/transacciones\/acuerdo\/entregable","name":"marketplace.transacciones.acuerdo.entregable.index","action":"App\Http\Controllers\EntregableAcuerdoController@index"},{"host":null,"methods":["POST"],"uri":"marketplace\/transacciones\/acuerdo\/entregable","name":"marketplace.transacciones.acuerdo.entregable.store","action":"App\Http\Controllers\EntregableAcuerdoController@store"},{"host":null,"methods":["PUT","PATCH"],"uri":"marketplace\/transacciones\/acuerdo\/entregable\/{entregable}","name":"marketplace.transacciones.acuerdo.entregable.update","action":"App\Http\Controllers\EntregableAcuerdoController@update"},{"host":null,"methods":["DELETE"],"uri":"marketplace\/transacciones\/acuerdo\/entregable\/{entregable}","name":"marketplace.transacciones.acuerdo.entregable.destroy","action":"App\Http\Controllers\EntregableAcuerdoController@destroy"},{"host":null,"methods":["GET","HEAD"],"uri":"marketplace\/transacciones\/acuerdo\/usuario","name":"marketplace.transacciones.acuerdo.usuario.index","action":"App\Http\Controllers\UsuarioAcuerdoController@index"},{"host":null,"methods":["POST"],"uri":"marketplace\/transacciones\/acuerdo\/usuario","name":"marketplace.transacciones.acuerdo.usuario.store","action":"App\Http\Controllers\UsuarioAcuerdoController@store"},{"host":null,"methods":["DELETE"],"uri":"marketplace\/transacciones\/acuerdo\/usuario\/{usuario}","name":"marketplace.transacciones.acuerdo.usuario.destroy","action":"App\Http\Controllers\UsuarioAcuerdoController@destroy"},{"host":null,"methods":["GET","HEAD"],"uri":"marketplace\/transacciones\/acuerdo\/empresario","name":"marketplace.transacciones.acuerdo.empresario.index","action":"App\Http\Controllers\UsuarioEmpresarioController@index"},{"host":null,"methods":["POST"],"uri":"marketplace\/transacciones\/acuerdo\/empresario","name":"marketplace.transacciones.acuerdo.empresario.store","action":"App\Http\Controllers\UsuarioEmpresarioController@store"},{"host":null,"methods":["PUT","PATCH"],"uri":"marketplace\/transacciones\/acuerdo\/empresario\/{empresario}","name":"marketplace.transacciones.acuerdo.empresario.update","action":"App\Http\Controllers\UsuarioEmpresarioController@update"},{"host":null,"methods":["DELETE"],"uri":"marketplace\/transacciones\/acuerdo\/empresario\/{empresario}","name":"marketplace.transacciones.acuerdo.empresario.destroy","action":"App\Http\Controllers\UsuarioEmpresarioController@destroy"},{"host":null,"methods":["GET","HEAD"],"uri":"marketplace\/transacciones\/discusion","name":"marketplace.transacciones.discusion.index","action":"App\Http\Controllers\DiscusionAcuerdoController@index"},{"host":null,"methods":["POST"],"uri":"marketplace\/transacciones\/discusion","name":"marketplace.transacciones.discusion.store","action":"App\Http\Controllers\DiscusionAcuerdoController@store"},{"host":null,"methods":["DELETE"],"uri":"marketplace\/transacciones\/discusion\/{discusion}","name":"marketplace.transacciones.discusion.destroy","action":"App\Http\Controllers\DiscusionAcuerdoController@destroy"},{"host":null,"methods":["GET","HEAD"],"uri":"marketplace\/transacciones\/acuerdo","name":"marketplace.transacciones.acuerdo.index","action":"App\Http\Controllers\AcuerdoCompraController@index"},{"host":null,"methods":["POST"],"uri":"marketplace\/transacciones\/acuerdo","name":"marketplace.transacciones.acuerdo.store","action":"App\Http\Controllers\AcuerdoCompraController@store"},{"host":null,"methods":["GET","HEAD"],"uri":"marketplace\/transacciones\/acuerdo\/{acuerdo}","name":"marketplace.transacciones.acuerdo.show","action":"App\Http\Controllers\AcuerdoCompraController@show"},{"host":null,"methods":["PUT","PATCH"],"uri":"marketplace\/transacciones\/acuerdo\/{acuerdo}","name":"marketplace.transacciones.acuerdo.update","action":"App\Http\Controllers\AcuerdoCompraController@update"},{"host":null,"methods":["GET","HEAD"],"uri":"marketplace\/transacciones\/evaluacion","name":"marketplace.transacciones.evaluacion.index","action":"App\Http\Controllers\EvaluacionCompraController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"marketplace\/transacciones\/evaluacion\/{evaluacion}","name":"marketplace.transacciones.evaluacion.show","action":"App\Http\Controllers\EvaluacionCompraController@show"},{"host":null,"methods":["PUT","PATCH"],"uri":"marketplace\/transacciones\/evaluacion\/{evaluacion}","name":"marketplace.transacciones.evaluacion.update","action":"App\Http\Controllers\EvaluacionCompraController@update"},{"host":null,"methods":["DELETE"],"uri":"marketplace\/transacciones\/evaluacion\/{evaluacion}","name":"marketplace.transacciones.evaluacion.destroy","action":"App\Http\Controllers\EvaluacionCompraController@destroy"},{"host":null,"methods":["GET","HEAD"],"uri":"marketplace\/transacciones\/factura","name":"marketplace.transacciones.factura","action":"App\Http\Controllers\EvaluacionCompraController@bill"},{"host":null,"methods":["POST"],"uri":"marketplace\/transacciones\/facturauploader","name":"marketplace.transacciones.facturauploader","action":"App\Http\Controllers\EvaluacionCompraController@billUploader"},{"host":null,"methods":["GET","HEAD"],"uri":"marketplace\/transacciones\/exportar","name":"marketplace.transacciones.exportar","action":"App\Http\Controllers\CompraController@exportar"},{"host":null,"methods":["GET","HEAD"],"uri":"marketplace\/transacciones","name":"marketplace.transacciones.index","action":"App\Http\Controllers\CompraController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"marketplace\/compra","name":"marketplace.compra.index","action":"App\Http\Controllers\CompraController@index"},{"host":null,"methods":["POST"],"uri":"marketplace\/compra","name":"marketplace.compra.store","action":"App\Http\Controllers\CompraController@store"},{"host":null,"methods":["GET","HEAD"],"uri":"marketplace\/compra\/{compra}","name":"marketplace.compra.show","action":"App\Http\Controllers\CompraController@show"},{"host":null,"methods":["PUT","PATCH"],"uri":"marketplace\/compra\/{compra}","name":"marketplace.compra.update","action":"App\Http\Controllers\CompraController@update"},{"host":null,"methods":["GET","HEAD"],"uri":"marketplace\/exportar","name":"marketplace.exportar","action":"App\Http\Controllers\ProductoController@exportar"},{"host":null,"methods":["GET","HEAD"],"uri":"marketplace\/vouchers","name":"marketplace.vouchers.index","action":"App\Http\Controllers\DetalleVoucherController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"marketplace\/vouchers\/{voucher}","name":"marketplace.vouchers.show","action":"App\Http\Controllers\DetalleVoucherController@show"},{"host":null,"methods":["GET","HEAD"],"uri":"marketplace\/asignaciones","name":"marketplace.asignaciones.index","action":"App\Http\Controllers\AsignacionMarketplaceController@index"},{"host":null,"methods":["POST"],"uri":"marketplace\/asignaciones","name":"marketplace.asignaciones.store","action":"App\Http\Controllers\AsignacionMarketplaceController@store"},{"host":null,"methods":["GET","HEAD"],"uri":"marketplace\/asignaciones\/{asignacione}","name":"marketplace.asignaciones.show","action":"App\Http\Controllers\AsignacionMarketplaceController@show"},{"host":null,"methods":["DELETE"],"uri":"marketplace\/asignaciones\/{asignacione}","name":"marketplace.asignaciones.destroy","action":"App\Http\Controllers\AsignacionMarketplaceController@destroy"},{"host":null,"methods":["GET","HEAD"],"uri":"marketplace\/promociones","name":"marketplace.promociones.index","action":"App\Http\Controllers\PromocionController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"marketplace\/promociones\/{promocione}","name":"marketplace.promociones.show","action":"App\Http\Controllers\PromocionController@show"},{"host":null,"methods":["PUT","PATCH"],"uri":"marketplace\/promociones\/{promocione}","name":"marketplace.promociones.update","action":"App\Http\Controllers\PromocionController@update"},{"host":null,"methods":["GET","HEAD"],"uri":"marketplace","name":"marketplace.index","action":"App\Http\Controllers\ProductoController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"marketplace\/{marketplace}","name":"marketplace.show","action":"App\Http\Controllers\ProductoController@show"},{"host":null,"methods":["PUT","PATCH"],"uri":"marketplace\/{marketplace}","name":"marketplace.update","action":"App\Http\Controllers\ProductoController@update"},{"host":null,"methods":["GET","HEAD"],"uri":"asignacion","name":"asignacion.index","action":"App\Http\Controllers\AsignacionController@index"},{"host":null,"methods":["POST"],"uri":"asignacion","name":"asignacion.store","action":"App\Http\Controllers\AsignacionController@store"},{"host":null,"methods":["PUT","PATCH"],"uri":"asignacion\/{asignacion}","name":"asignacion.update","action":"App\Http\Controllers\AsignacionController@update"},{"host":null,"methods":["DELETE"],"uri":"asignacion\/{asignacion}","name":"asignacion.destroy","action":"App\Http\Controllers\AsignacionController@destroy"},{"host":null,"methods":["GET","HEAD"],"uri":"discusion\/comentario","name":"discusion.comentario.index","action":"App\Http\Controllers\ComentarioDiscusionController@index"},{"host":null,"methods":["POST"],"uri":"discusion\/comentario","name":"discusion.comentario.store","action":"App\Http\Controllers\ComentarioDiscusionController@store"},{"host":null,"methods":["DELETE"],"uri":"discusion\/comentario\/{comentario}","name":"discusion.comentario.destroy","action":"App\Http\Controllers\ComentarioDiscusionController@destroy"},{"host":null,"methods":["GET","HEAD"],"uri":"voucher","name":"voucher.index","action":"App\Http\Controllers\VoucherController@index"},{"host":null,"methods":["POST"],"uri":"voucher","name":"voucher.store","action":"App\Http\Controllers\VoucherController@store"},{"host":null,"methods":["PUT","PATCH"],"uri":"voucher\/{voucher}","name":"voucher.update","action":"App\Http\Controllers\VoucherController@update"},{"host":null,"methods":["GET","HEAD"],"uri":"reportes\/empodera","name":"reportes.empodera.index","action":"App\Http\Controllers\Reportes\Innpulsa\ReportEmpoderaController@index"},{"host":null,"methods":["POST"],"uri":"reportes\/empodera","name":"reportes.empodera.store","action":"App\Http\Controllers\Reportes\Innpulsa\ReportEmpoderaController@store"},{"host":null,"methods":["GET","HEAD"],"uri":"reportes\/monitoreo12","name":"reportes.monitoreo12.index","action":"App\Http\Controllers\Reportes\Monitoreo12Controller@index"},{"host":null,"methods":["POST"],"uri":"reportes\/monitoreo12","name":"reportes.monitoreo12.store","action":"App\Http\Controllers\Reportes\Monitoreo12Controller@store"},{"host":null,"methods":["GET","HEAD"],"uri":"reportes\/reto3","name":"reportes.reto3.index","action":"App\Http\Controllers\Reportes\Reto3Controller@index"},{"host":null,"methods":["POST"],"uri":"reportes\/reto3","name":"reportes.reto3.store","action":"App\Http\Controllers\Reportes\Reto3Controller@store"},{"host":null,"methods":["GET","HEAD"],"uri":"reportes\/reto4","name":"reportes.reto4.index","action":"App\Http\Controllers\Reportes\Reto4Controller@index"},{"host":null,"methods":["POST"],"uri":"reportes\/reto4","name":"reportes.reto4.store","action":"App\Http\Controllers\Reportes\Reto4Controller@store"},{"host":null,"methods":["GET","HEAD"],"uri":"reportes\/cursos","name":"reportes.cursos.index","action":"App\Http\Controllers\Reportes\CursoController@index"},{"host":null,"methods":["POST"],"uri":"reportes\/cursos","name":"reportes.cursos.store","action":"App\Http\Controllers\Reportes\CursoController@store"},{"host":null,"methods":["GET","HEAD"],"uri":"reportes\/unicoempo","name":"reportes.unicoempo.index","action":"App\Http\Controllers\Reportes\UnicoEmpoderaController@index"},{"host":null,"methods":["POST"],"uri":"reportes\/unicoempo","name":"reportes.unicoempo.store","action":"App\Http\Controllers\Reportes\UnicoEmpoderaController@store"},{"host":null,"methods":["GET","HEAD"],"uri":"reportes\/monitoreo","name":"reportes.monitoreo.index","action":"App\Http\Controllers\Reportes\MonitoreoController@index"},{"host":null,"methods":["POST"],"uri":"reportes\/monitoreo","name":"reportes.monitoreo.store","action":"App\Http\Controllers\Reportes\MonitoreoController@store"},{"host":null,"methods":["GET","HEAD"],"uri":"reportes\/evaluaciones","name":"reportes.evaluaciones.index","action":"App\Http\Controllers\Reportes\EvaluacionController@index"},{"host":null,"methods":["POST"],"uri":"reportes\/evaluaciones","name":"reportes.evaluaciones.store","action":"App\Http\Controllers\Reportes\EvaluacionController@store"},{"host":null,"methods":["GET","HEAD"],"uri":"reportes\/seguimiento","name":"reportes.seguimiento.index","action":"App\Http\Controllers\Reportes\SeguimientoConvocatoriaController@index"},{"host":null,"methods":["POST"],"uri":"reportes\/seguimiento","name":"reportes.seguimiento.store","action":"App\Http\Controllers\Reportes\SeguimientoConvocatoriaController@store"},{"host":null,"methods":["GET","HEAD"],"uri":"reportes\/votos","name":"reportes.votos.index","action":"App\Http\Controllers\Reportes\VotoController@index"},{"host":null,"methods":["POST"],"uri":"reportes\/votos","name":"reportes.votos.store","action":"App\Http\Controllers\Reportes\VotoController@store"},{"host":null,"methods":["GET","HEAD"],"uri":"reportes\/usuarios","name":"reportes.usuarios.index","action":"App\Http\Controllers\Reportes\ReporteUsuarioController@index"},{"host":null,"methods":["POST"],"uri":"reportes\/usuarios","name":"reportes.usuarios.store","action":"App\Http\Controllers\Reportes\ReporteUsuarioController@store"},{"host":null,"methods":["GET","HEAD"],"uri":"reportes\/gestion","name":"reportes.gestion.index","action":"App\Http\Controllers\Reportes\GestionController@index"},{"host":null,"methods":["DELETE"],"uri":"reportes\/gestion\/{gestion}","name":"reportes.gestion.destroy","action":"App\Http\Controllers\Reportes\GestionController@destroy"},{"host":null,"methods":["GET","HEAD"],"uri":"reportes\/eventos","name":"reportes.eventos.index","action":"App\Http\Controllers\Reportes\Compensar\ReporteGeneralEventos@index"},{"host":null,"methods":["POST"],"uri":"reportes\/eventos","name":"reportes.eventos.store","action":"App\Http\Controllers\Reportes\Compensar\ReporteGeneralEventos@store"},{"host":null,"methods":["GET","HEAD"],"uri":"reportes\/evaluationgeneral","name":"reportes.evaluationgeneral.index","action":"App\Http\Controllers\Reportes\Innpulsa\EvaluacionGeneralController@index"},{"host":null,"methods":["POST"],"uri":"reportes\/evaluationgeneral","name":"reportes.evaluationgeneral.store","action":"App\Http\Controllers\Reportes\Innpulsa\EvaluacionGeneralController@store"},{"host":null,"methods":["GET","HEAD"],"uri":"reportes\/dinamiza\/usuarios","name":"reportes.dinamiza.usuarios.index","action":"App\Http\Controllers\Reportes\Dinamiza\ReporteUsuarioController@index"},{"host":null,"methods":["POST"],"uri":"reportes\/dinamiza\/usuarios","name":"reportes.dinamiza.usuarios.store","action":"App\Http\Controllers\Reportes\Dinamiza\ReporteUsuarioController@store"},{"host":null,"methods":["GET","HEAD"],"uri":"reportes\/dinamiza\/programas","name":"reportes.dinamiza.programas.index","action":"App\Http\Controllers\Reportes\Dinamiza\ReporteProgramaController@index"},{"host":null,"methods":["POST"],"uri":"reportes\/dinamiza\/programas","name":"reportes.dinamiza.programas.store","action":"App\Http\Controllers\Reportes\Dinamiza\ReporteProgramaController@store"},{"host":null,"methods":["GET","HEAD"],"uri":"ciudades\/localidades\/barrios","name":"ciudades.localidades.barrios.index","action":"App\Http\Controllers\BarrioLocalidadController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"ciudades\/localidades","name":"ciudades.localidades.index","action":"App\Http\Controllers\LocalidadCiudadController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"ciudades","name":"ciudades.index","action":"App\Http\Controllers\CiudadController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"privacidad","name":"privacidad.index","action":"App\Http\Controllers\PrivacidadContenidoController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"formulario\/respuestas\/exportar\/{usersurvey}","name":"formulario.respuestas.exportar","action":"App\Http\Controllers\RespuestaController@exportar"},{"host":null,"methods":["GET","HEAD"],"uri":"formulario\/respuestas\/exportarservices\/{usersurvey}","name":"formulario.respuestas.exportSpecializedService","action":"App\Http\Controllers\RespuestaController@exportSpecializedService"},{"host":null,"methods":["GET","HEAD"],"uri":"formulario\/pregunta\/opcion","name":"formulario.pregunta.opcion.index","action":"App\Http\Controllers\OpcionPreguntaEncuestaController@index"},{"host":null,"methods":["POST"],"uri":"formulario\/pregunta\/opcion","name":"formulario.pregunta.opcion.store","action":"App\Http\Controllers\OpcionPreguntaEncuestaController@store"},{"host":null,"methods":["PUT","PATCH"],"uri":"formulario\/pregunta\/opcion\/{opcion}","name":"formulario.pregunta.opcion.update","action":"App\Http\Controllers\OpcionPreguntaEncuestaController@update"},{"host":null,"methods":["DELETE"],"uri":"formulario\/pregunta\/opcion\/{opcion}","name":"formulario.pregunta.opcion.destroy","action":"App\Http\Controllers\OpcionPreguntaEncuestaController@destroy"},{"host":null,"methods":["GET","HEAD"],"uri":"formulario\/version","name":"formulario.version.index","action":"App\Http\Controllers\VersionFormularioController@index"},{"host":null,"methods":["POST"],"uri":"formulario\/version","name":"formulario.version.store","action":"App\Http\Controllers\VersionFormularioController@store"},{"host":null,"methods":["GET","HEAD"],"uri":"formulario\/pregunta","name":"formulario.pregunta.index","action":"App\Http\Controllers\PreguntaFormularioController@index"},{"host":null,"methods":["POST"],"uri":"formulario\/pregunta","name":"formulario.pregunta.store","action":"App\Http\Controllers\PreguntaFormularioController@store"},{"host":null,"methods":["PUT","PATCH"],"uri":"formulario\/pregunta\/{preguntum}","name":"formulario.pregunta.update","action":"App\Http\Controllers\PreguntaFormularioController@update"},{"host":null,"methods":["DELETE"],"uri":"formulario\/pregunta\/{preguntum}","name":"formulario.pregunta.destroy","action":"App\Http\Controllers\PreguntaFormularioController@destroy"},{"host":null,"methods":["GET","HEAD"],"uri":"formulario\/grupo","name":"formulario.grupo.index","action":"App\Http\Controllers\GrupoPreguntaEncuestaController@index"},{"host":null,"methods":["POST"],"uri":"formulario\/grupo","name":"formulario.grupo.store","action":"App\Http\Controllers\GrupoPreguntaEncuestaController@store"},{"host":null,"methods":["GET","HEAD"],"uri":"formulario\/grupo\/{grupo}","name":"formulario.grupo.show","action":"App\Http\Controllers\GrupoPreguntaEncuestaController@show"},{"host":null,"methods":["PUT","PATCH"],"uri":"formulario\/grupo\/{grupo}","name":"formulario.grupo.update","action":"App\Http\Controllers\GrupoPreguntaEncuestaController@update"},{"host":null,"methods":["DELETE"],"uri":"formulario\/grupo\/{grupo}","name":"formulario.grupo.destroy","action":"App\Http\Controllers\GrupoPreguntaEncuestaController@destroy"},{"host":null,"methods":["GET","HEAD"],"uri":"formulario\/respuesta","name":"formulario.respuesta.index","action":"App\Http\Controllers\UsuarioEncuestaController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"formulario\/paginas","name":"formulario.paginas.index","action":"App\Http\Controllers\PaginasEncuestaController@index"},{"host":null,"methods":["POST"],"uri":"formulario\/paginas","name":"formulario.paginas.store","action":"App\Http\Controllers\PaginasEncuestaController@store"},{"host":null,"methods":["PUT","PATCH"],"uri":"formulario\/paginas\/{pagina}","name":"formulario.paginas.update","action":"App\Http\Controllers\PaginasEncuestaController@update"},{"host":null,"methods":["GET","HEAD"],"uri":"formulario\/subpreguntas","name":"formulario.subpreguntas.index","action":"App\Http\Controllers\SubPreguntasController@index"},{"host":null,"methods":["POST"],"uri":"formulario\/subpreguntas","name":"formulario.subpreguntas.store","action":"App\Http\Controllers\SubPreguntasController@store"},{"host":null,"methods":["PUT","PATCH"],"uri":"formulario\/subpreguntas\/{subpregunta}","name":"formulario.subpreguntas.update","action":"App\Http\Controllers\SubPreguntasController@update"},{"host":null,"methods":["GET","HEAD"],"uri":"formulario","name":"formulario.index","action":"App\Http\Controllers\FormularioController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"formulario\/create","name":"formulario.create","action":"App\Http\Controllers\FormularioController@create"},{"host":null,"methods":["POST"],"uri":"formulario","name":"formulario.store","action":"App\Http\Controllers\FormularioController@store"},{"host":null,"methods":["GET","HEAD"],"uri":"formulario\/{formulario}","name":"formulario.show","action":"App\Http\Controllers\FormularioController@show"},{"host":null,"methods":["GET","HEAD"],"uri":"formulario\/{formulario}\/edit","name":"formulario.edit","action":"App\Http\Controllers\FormularioController@edit"},{"host":null,"methods":["PUT","PATCH"],"uri":"formulario\/{formulario}","name":"formulario.update","action":"App\Http\Controllers\FormularioController@update"},{"host":null,"methods":["GET","HEAD"],"uri":"foro\/categoria","name":"foro.categoria.index","action":"App\Http\Controllers\CategoriaForoController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"foro\/categoria\/create","name":"foro.categoria.create","action":"App\Http\Controllers\CategoriaForoController@create"},{"host":null,"methods":["POST"],"uri":"foro\/categoria","name":"foro.categoria.store","action":"App\Http\Controllers\CategoriaForoController@store"},{"host":null,"methods":["GET","HEAD"],"uri":"foro\/categoria\/{categorium}","name":"foro.categoria.show","action":"App\Http\Controllers\CategoriaForoController@show"},{"host":null,"methods":["PUT","PATCH"],"uri":"foro\/categoria\/{categorium}","name":"foro.categoria.update","action":"App\Http\Controllers\CategoriaForoController@update"},{"host":null,"methods":["DELETE"],"uri":"foro\/categoria\/{categorium}","name":"foro.categoria.destroy","action":"App\Http\Controllers\CategoriaForoController@destroy"},{"host":null,"methods":["GET","HEAD"],"uri":"foro","name":"foro.index","action":"App\Http\Controllers\ForoController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"foro\/{foro}","name":"foro.show","action":"App\Http\Controllers\ForoController@show"},{"host":null,"methods":["PUT","PATCH"],"uri":"foro\/{foro}","name":"foro.update","action":"App\Http\Controllers\ForoController@update"},{"host":null,"methods":["GET","HEAD"],"uri":"notificacion\/usuario","name":"notificacion.usuario.index","action":"App\Http\Controllers\DetalleNotificacionUsuarioController@index"},{"host":null,"methods":["POST"],"uri":"notificacion\/usuario","name":"notificacion.usuario.store","action":"App\Http\Controllers\DetalleNotificacionUsuarioController@store"},{"host":null,"methods":["GET","HEAD"],"uri":"notificacion\/output","name":"notificacion.output.index","action":"App\Http\Controllers\NotificacionOutputController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"notificacion\/output\/create","name":"notificacion.output.create","action":"App\Http\Controllers\NotificacionOutputController@create"},{"host":null,"methods":["POST"],"uri":"notificacion\/output","name":"notificacion.output.store","action":"App\Http\Controllers\NotificacionOutputController@store"},{"host":null,"methods":["PUT","PATCH"],"uri":"notificacion\/output\/{output}","name":"notificacion.output.update","action":"App\Http\Controllers\NotificacionOutputController@update"},{"host":null,"methods":["DELETE"],"uri":"notificacion\/output\/{output}","name":"notificacion.output.destroy","action":"App\Http\Controllers\NotificacionOutputController@destroy"},{"host":null,"methods":["GET","HEAD"],"uri":"evento\/respuestas\/exportar\/{evento}","name":"evento.respuestas.exportar","action":"App\Http\Controllers\EventoController@exportar"},{"host":null,"methods":["GET","HEAD"],"uri":"evento\/organizadorev","name":"evento.organizerev","action":"App\Http\Controllers\OrganizadorEventoController@organizerEvent"},{"host":null,"methods":["GET","HEAD"],"uri":"evento\/search","name":"evento.search","action":"App\Http\Controllers\EventoController@search"},{"host":null,"methods":["GET","HEAD"],"uri":"evento\/organizador","name":"evento.organizador.index","action":"App\Http\Controllers\OrganizadorEventoController@index"},{"host":null,"methods":["POST"],"uri":"evento\/organizador","name":"evento.organizador.store","action":"App\Http\Controllers\OrganizadorEventoController@store"},{"host":null,"methods":["DELETE"],"uri":"evento\/organizador\/{organizador}","name":"evento.organizador.destroy","action":"App\Http\Controllers\OrganizadorEventoController@destroy"},{"host":null,"methods":["GET","HEAD"],"uri":"evento\/participante","name":"evento.participante.index","action":"App\Http\Controllers\UsuarioEventoController@index"},{"host":null,"methods":["POST"],"uri":"evento\/participante","name":"evento.participante.store","action":"App\Http\Controllers\UsuarioEventoController@store"},{"host":null,"methods":["DELETE"],"uri":"evento\/participante\/{participante}","name":"evento.participante.destroy","action":"App\Http\Controllers\UsuarioEventoController@destroy"},{"host":null,"methods":["GET","HEAD"],"uri":"evento\/asistencia","name":"evento.asistencia.index","action":"App\Http\Controllers\ControlAsistenciaController@index"},{"host":null,"methods":["POST"],"uri":"evento\/asistencia","name":"evento.asistencia.store","action":"App\Http\Controllers\ControlAsistenciaController@store"},{"host":null,"methods":["DELETE"],"uri":"evento\/asistencia\/{asistencium}","name":"evento.asistencia.destroy","action":"App\Http\Controllers\ControlAsistenciaController@destroy"},{"host":null,"methods":["GET","HEAD"],"uri":"evento\/beneficio","name":"evento.beneficio.index","action":"App\Http\Controllers\ListaBeneficioEventoController@index"},{"host":null,"methods":["POST"],"uri":"evento\/beneficio","name":"evento.beneficio.store","action":"App\Http\Controllers\ListaBeneficioEventoController@store"},{"host":null,"methods":["DELETE"],"uri":"evento\/beneficio\/{beneficio}","name":"evento.beneficio.destroy","action":"App\Http\Controllers\ListaBeneficioEventoController@destroy"},{"host":null,"methods":["POST"],"uri":"evento\/certificado","name":"evento.certificado","action":"App\Http\Controllers\EventoController@certificado"},{"host":null,"methods":["GET","HEAD"],"uri":"evento\/usuario\/invitacion","name":"evento.usuario.invitacion.index","action":"App\Http\Controllers\InvitacionEventoController@index"},{"host":null,"methods":["POST"],"uri":"evento\/usuario\/invitacion","name":"evento.usuario.invitacion.store","action":"App\Http\Controllers\InvitacionEventoController@store"},{"host":null,"methods":["POST"],"uri":"evento\/sesion\/orden","name":"evento.sesion.orden","action":"App\Http\Controllers\SesionEventoController@order"},{"host":null,"methods":["GET","HEAD"],"uri":"evento\/sesion","name":"evento.sesion.index","action":"App\Http\Controllers\SesionEventoController@index"},{"host":null,"methods":["POST"],"uri":"evento\/sesion","name":"evento.sesion.store","action":"App\Http\Controllers\SesionEventoController@store"},{"host":null,"methods":["PUT","PATCH"],"uri":"evento\/sesion\/{sesion}","name":"evento.sesion.update","action":"App\Http\Controllers\SesionEventoController@update"},{"host":null,"methods":["GET","HEAD"],"uri":"evento\/eventocategoria","name":"evento.eventocategoria.index","action":"App\Http\Controllers\EventoCategoriaController@index"},{"host":null,"methods":["POST"],"uri":"evento\/eventocategoria","name":"evento.eventocategoria.store","action":"App\Http\Controllers\EventoCategoriaController@store"},{"host":null,"methods":["DELETE"],"uri":"evento\/eventocategoria\/{eventocategorium}","name":"evento.eventocategoria.destroy","action":"App\Http\Controllers\EventoCategoriaController@destroy"},{"host":null,"methods":["GET","HEAD"],"uri":"evento\/eventoetapa","name":"evento.eventoetapa.index","action":"App\Http\Controllers\EventoEtapaController@index"},{"host":null,"methods":["POST"],"uri":"evento\/eventoetapa","name":"evento.eventoetapa.store","action":"App\Http\Controllers\EventoEtapaController@store"},{"host":null,"methods":["DELETE"],"uri":"evento\/eventoetapa\/{eventoetapa}","name":"evento.eventoetapa.destroy","action":"App\Http\Controllers\EventoEtapaController@destroy"},{"host":null,"methods":["GET","HEAD"],"uri":"evento","name":"evento.index","action":"App\Http\Controllers\EventoController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"evento\/create","name":"evento.create","action":"App\Http\Controllers\EventoController@create"},{"host":null,"methods":["POST"],"uri":"evento","name":"evento.store","action":"App\Http\Controllers\EventoController@store"},{"host":null,"methods":["GET","HEAD"],"uri":"evento\/{evento}","name":"evento.show","action":"App\Http\Controllers\EventoController@show"},{"host":null,"methods":["GET","HEAD"],"uri":"evento\/{evento}\/edit","name":"evento.edit","action":"App\Http\Controllers\EventoController@edit"},{"host":null,"methods":["PUT","PATCH"],"uri":"evento\/{evento}","name":"evento.update","action":"App\Http\Controllers\EventoController@update"},{"host":null,"methods":["GET","HEAD"],"uri":"beneficio","name":"beneficio.index","action":"App\Http\Controllers\BeneficioEventoController@index"},{"host":null,"methods":["POST"],"uri":"beneficio","name":"beneficio.store","action":"App\Http\Controllers\BeneficioEventoController@store"},{"host":null,"methods":["GET","HEAD"],"uri":"patrocinador","name":"patrocinador.index","action":"App\Http\Controllers\PatrocinadorController@index"},{"host":null,"methods":["POST"],"uri":"patrocinador","name":"patrocinador.store","action":"App\Http\Controllers\PatrocinadorController@store"},{"host":null,"methods":["GET","HEAD"],"uri":"actividad","name":"actividad.index","action":"App\Http\Controllers\LogActividadController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"tag","name":"tag.index","action":"App\Http\Controllers\TagController@index"}],
            prefix: '',

            route : function (name, parameters, route) {
                route = route || this.getByName(name);

                if ( ! route ) {
                    return undefined;
                }

                return this.toRoute(route, parameters);
            },

            url: function (url, parameters) {
                parameters = parameters || [];

                var uri = url + '/' + parameters.join('/');

                return this.getCorrectUrl(uri);
            },

            toRoute : function (route, parameters) {
                var uri = this.replaceNamedParameters(route.uri, parameters);
                var qs  = this.getRouteQueryString(parameters);

                if (this.absolute && this.isOtherHost(route)){
                    return "//" + route.host + "/" + uri + qs;
                }

                return this.getCorrectUrl(uri + qs);
            },

            isOtherHost: function (route){
                return route.host && route.host != window.location.hostname;
            },

            replaceNamedParameters : function (uri, parameters) {
                uri = uri.replace(/\{(.*?)\??\}/g, function(match, key) {
                    if (parameters.hasOwnProperty(key)) {
                        var value = parameters[key];
                        delete parameters[key];
                        return value;
                    } else {
                        return match;
                    }
                });

                // Strip out any optional parameters that were not given
                uri = uri.replace(/\/\{.*?\?\}/g, '');

                return uri;
            },

            getRouteQueryString : function (parameters) {
                var qs = [];
                for (var key in parameters) {
                    if (parameters.hasOwnProperty(key)) {
                        qs.push(key + '=' + parameters[key]);
                    }
                }

                if (qs.length < 1) {
                    return '';
                }

                return '?' + qs.join('&');
            },

            getByName : function (name) {
                for (var key in this.routes) {
                    if (this.routes.hasOwnProperty(key) && this.routes[key].name === name) {
                        return this.routes[key];
                    }
                }
            },

            getByAction : function(action) {
                for (var key in this.routes) {
                    if (this.routes.hasOwnProperty(key) && this.routes[key].action === action) {
                        return this.routes[key];
                    }
                }
            },

            getCorrectUrl: function (uri) {
                var url = this.prefix + '/' + uri.replace(/^\/?/, '');

                if ( ! this.absolute) {
                    return url;
                }

                return this.rootUrl.replace('/\/?$/', '') + url;
            }
        };

        var getLinkAttributes = function(attributes) {
            if ( ! attributes) {
                return '';
            }

            var attrs = [];
            for (var key in attributes) {
                if (attributes.hasOwnProperty(key)) {
                    attrs.push(key + '="' + attributes[key] + '"');
                }
            }

            return attrs.join(' ');
        };

        var getHtmlLink = function (url, title, attributes) {
            title      = title || url;
            attributes = getLinkAttributes(attributes);

            return '<a href="' + url + '" ' + attributes + '>' + title + '</a>';
        };

        return {
            // Generate a url for a given controller action.
            // Route.action('HomeController@getIndex', [params = {}])
            action : function (name, parameters) {
                parameters = parameters || {};

                return routes.route(name, parameters, routes.getByAction(name));
            },

            // Generate a url for a given named route.
            // Route.route('routeName', [params = {}])
            route : function (route, parameters) {
                parameters = parameters || {};

                return routes.route(route, parameters);
            },

            // Generate a fully qualified URL to the given path.
            // Route.route('url', [params = {}])
            url : function (route, parameters) {
                parameters = parameters || {};

                return routes.url(route, parameters);
            },

            // Generate a html link to the given url.
            // Route.link_to('foo/bar', [title = url], [attributes = {}])
            link_to : function (url, title, attributes) {
                url = this.url(url);

                return getHtmlLink(url, title, attributes);
            },

            // Generate a html link to the given route.
            // Route.link_to_route('route.name', [title=url], [parameters = {}], [attributes = {}])
            link_to_route : function (route, title, parameters, attributes) {
                var url = this.route(route, parameters);

                return getHtmlLink(url, title, attributes);
            },

            // Generate a html link to the given controller action.
            // Route.link_to_action('HomeController@getIndex', [title=url], [parameters = {}], [attributes = {}])
            link_to_action : function(action, title, parameters, attributes) {
                var url = this.action(action, parameters);

                return getHtmlLink(url, title, attributes);
            }

        };

    }).call(this);

    /**
     * Expose the class either via AMD, CommonJS or the global object
     */
    if (typeof define === 'function' && define.amd) {
        define(function () {
            return laroute;
        });
    }
    else if (typeof module === 'object' && module.exports){
        module.exports = laroute;
    }
    else {
        window.Route = laroute;
    }

}).call(this);



// parameterization file
// --------------------

(function () {

	var _tp = (function () {

		return {
		    getState: {
		        'progress': 1,
		        'review': 2,
		        'cancelled': 3,
		        'live': 4,
		        'correction': 5,
		        'confirm': 6,
		        'confirmed': 7,
		        'active': 8,
		        'inactive': 9,
		        'feedback': 10,
		        'complete': 11,
		        'qualified': 12,
		        'removed': 13,
		        'pending': 14,
		        'evaluated': 15,
		        'closed': 16,
		        'rejected': 25,
                'finalized': 29,
                'to_finalize': 30
		    },

			typeEvent: {
		        'mentoring': 1,
		        'call': 2,
		        'meeting': 3
			},

		    thumbs: {
		        'avatar': function () {
		            return 'http://static.tuproyecto.com/images/svg/no-user-image.svg';
		        },
		        'global': function () {
		            return 'http://static.tuproyecto.com/images/svg/no-image.svg';
		        }
		    },

		    product: {
		        'class' : {
		            'product': 1,
		            'reward': 2
		        }
		    },

		    getClassEntrepreneurship: {
		        'idea': 1,
		        'entrepreneurship': 2,
		        'group': 3,
		        'company': 4,
		        'grouptwo': 5
			},
			
			typeParameterInstitution: {
				'color': 1,
				'image_logo_header':  2,
				'image':  3,
				'value':  4,
				'video':  5
			},

			getTypeCourseContent: {
				'attachment': 1,
				'article': 2,
				'evaluation': 3,
				'homework': 4
			},

		    getTypeAttachment: {
		        'pdf': 1,
		        'youtube': 2,
		        'flash': 3,
		        'vimeo': 4,
		        'html': 5,
				'link':8,
				'survey':9
		    },

		    getTypeRole: {
		        'platform': 1,
		        'administrator': 2
		    },

		    getTypeModule: {
		        'platform': 1,
		        'landing': 2,
		        'administrator': 3
		    },

            docAttached: {
                'image': 5,
                'curriculum': 10
            },

		    typePart: {
		        'seller': 1,
		        'purchaser': 2
		    },

		    typeUser: {
		        'person': 1,
		        'entity': 2
		    },

		    typeProgram: {
                'internal': 1,
                'external': 2
            },

            courseOrientation: {
		        'internal': 1,
		        'external': 2
		    },

			typePrivacy: {
				'private': 1,
				'public': 2,
                'hidden': 3
			},

		    orientationProgram: {
		        'entity': 1,
		        'user': 2
		    },

		    getOrientationSpace: {
		        'user': 1,
		        'project': 2
		    },

		    inDocs: [
		        'pdf',
		        'doc',
		        'docx',
		        'xls',
		        'xlsx',
		        'ppt',
		        'pptx',
                'csv',
                'zip',
                'jpg',
                'jpeg',
                'png'
		    ],

		    inVideos: [
		        'swf',
		        'flash',
		        'youtube',
		        'vimeo',
		        'html',
		        'mp4',
		        'webm',
		        'ogg',
		        '3gp',
		        'flv'
		    ],

		    typeQuestionSurvey: {
		        'open': 1,
		        'single': 2,
		        'multiple': 3,
		        'upload': 4,
		        'matriz': 5
			},
			
			typeCriteriaEvaluation: {
		        'selector': 1,
		        'boolean': 2,
		        'stars': 3
		    },

		    classQuestionSurvey: {
		        'visible': 1,
		        'hidden': 2
		    },

		    typeQuestionField: {
		        'singleText': 1,
		        'longText': 2,
		        'number_format': 3,
		        'full_year': 4,
		        'cities': 5,
		        'pass_confirm': 6,
		        'agree_terms': 7,
		        'email': 8,
		        'url': 9,
		        'url_simple': 10,
		        'image': 11,
		        'image_multiple': 12,
		        'attachment': 13,
		        'date': 14,
		        'select': 15,
		        'ciiu': 16,
		        'education_level': 17,
		        'economic_sector': 18,
		        'currency': 19,
		        'single_check': 20,
		        'multiple_check': 21,
		        'phone': 22,
		        'percentage': 23,
		        'integer': 24,
		        'identification': 25
		    },

		    getInstitution: {
				'redcoo': 29,
		        'terpel': 37,
				'innpulsa': 51,
		        'ecopetrol': 53
		    },

		    typeNotify: {
		    	'general': 1,
		    	'friendship': 2
		    },

		    getTypePayment: {
		        'voucher': 2
		    },

		    currencyMasks : {
		    	'cop': 'currency-mask-cop',
		    	'usd': 'currency-mask-usd'
		    },

		    typeItemMentoring: {
		        'mentor': 1,
		        'entrepreneurship': 2
		    },

		    getPhases: {
		        'general': 1,
		        'one_challenge': 134,
		        'two_challenge': 137,
		        'three_challenge': 138,
		        'four_challenge': 139,
				'challenge_1.2': 150,
				'empodera2020_two': 250,
				'aldea__20__moment_3': 255
		    },

		    getProgram: {
				'invitation_entrepreneurs': 113,
				'empodera': 198,
				'empodera2020': 471 ,
                'specialized_service_advisors': 185,
		        'club_best': 115,
		        'award_innova': 121,
				'participants_only': 122,
				'register': 196,
                'reg_mentores_provedores': 350,
				'reg_entidades_provedores': 351,
				'empodera__2020': 471,
				'aldea__20': 504
		    },

		    getStateAgreement: {
                'progress': 1,
                'correction': 5,
		        'confirm': 6,
		        'confirmed': 7 ,
		        'active': 8,
		        'removed': 13,
		        'finalized': 29,
		        'to_finalize': 30
		    },

            getIconTypeAttachment: {
				1: 'fa fa-file-archive-o',
                2: 'fa fa-youtube-play',
                4: 'fa fa-vimeo-square',
                5: 'fa fa-html5',
                8: 'fa fa-link'
			},

			getIconTypeCourseContent: {
				1: 'fa fa-file-text-o',
                2: 'fa fa-newspaper-o',
                3: 'fa fa-file-word-o',
                4: 'fa fa-files-o'
			},

            getFormPaginationType: {
                'questions': 1,
                'pages': 2
            },

			getModule: {
				'calendar': 13,
                'blog': 14,
				'program': 28,
				'course': 24,
                'agreements': 52
			},

            getProgramClass: {
                'project': 1,
                'entity': 2
            },

            getRole: {
				'admin': 2,
                'mentor': 7,
                'seller': 14
            },

            messages: {
		        notBeneficie: "No existen beneficios creados ¿ Estas seguro de marcar asistencia ?",
                typeError: '{file} tiene una extensión inválida. Extensiones válidas {extensions}.',
                sizeError: "{file} es demasiado grande, el tamaño máximo de archivo es {sizeLimit}.",
                minSizeError: "{file} es demasiado pequeño, el tamaño mínimo de archivo es {minSizeLimit}.",
                emptyError: "{file} está vacío, por favor seleccione los archivos nuevamente sin él.",
                noFilesError: "No hay archivos para cargar",
                tooManyItemsError: "Demasiados articulos ({netItems}) sería cargado. Límite de artículo es {itemLimit}.",
                maxHeightImageError: 'La imagen es muy alta.',
                maxWidthImageError: "La imagen es muy amplia.",
                minHeightImageError: "La imagen no es lo suficientemente alta",
                minWidthImageError: "La imagen no es lo suficientemente amplia",
                retryFailTooManyItems: "Error de reintentos - ha alcanzado el límite de su archivo.",
                onLeave: "Los archivos se cargan, si se va ahora, la carga se cancelará.",
                unsupportedBrowserIos8Safari: "Error irrecuperable: este navegador no permite la carga de archivos de ningún tipo debido a errores graves en iOS8 Safari. Utilice iOS8 Chrome hasta que Apple resuelva estos problemas."
            },

			getResource: {
				professions: 1
			},

            getTypePromo: {
                promotion: 1,
                advertisement: 2
			},

			getTypeNotification: {
				module: 1,
				text: 2
			},

			getAddressee: {
				addressee_to: 1,
				global: 2,
				filters: 3
			},

            messages: {
                typeError: '{file} tiene una extensión inválida. Extensiones válidas {extensions}.',
                sizeError: "{file} es demasiado grande, el tamaño máximo de archivo es {sizeLimit}.",
                minSizeError: "{file} es demasiado pequeño, el tamaño mínimo de archivo es {minSizeLimit}.",
                emptyError: "{file} está vacío, por favor seleccione los archivos nuevamente sin él.",
                noFilesError: "No hay archivos para cargar",
                tooManyItemsError: "Demasiados artículos ({netItems}) sería cargado. Límite de artículo es {itemLimit}.",
                maxHeightImageError: 'La imagen es muy alta.',
                maxWidthImageError: "La imagen es muy amplia.",
                minHeightImageError: "La imagen no es lo suficientemente alta",
                minWidthImageError: "La imagen no es lo suficientemente amplia",
                retryFailTooManyItems: "Error de reintentos - ha alcanzado el límite de su archivo.",
                onLeave: "Los archivos se cargan, si se va ahora, la carga se cancelará.",
                unsupportedBrowserIos8Safari: "Error irrecuperable: este navegador no permite la carga de archivos de ningún tipo debido a errores graves en iOS8 Safari. Utilice iOS8 Chrome hasta que Apple resuelva estos problemas."
            },

            text: {
                fileInputTitle: 'Carga un archivo',
                failUpload: 'La carga falló',
                paused: 'Pausado',
                waitingForResponse: 'Procesando...'
            },

            confirmMessage: "Estás seguro que quieres eliminar {filename}?",

			getTypeID: {
                'cc': 1,
                'ce': 2,
                'nit': 3,
                'ti': 4,
                'p': 5,
                'rc': 6,
                'rut': 7,
                'nui': 8
            },
		};

	}).call(this);


	/**
	* Expose the class either via AMD, CommonJS or the global object
	*/
	if (typeof define === 'function' && define.amd) {
		define(function () {
		    return _tp;
		});
	}
	else if (typeof module === 'object' && module.exports){
		module.exports = _tp;
	}
	else {
		window._tp = _tp;
	}

}).call(this);

/**
* Class ActivityLogModel of Backbone Model
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.ActivityLogModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('actividad.index') );
        },
        idAttribute: 'id',
        defaults: {
            'description': '',
            'properties': '',
            'causer_type' : '',
            'log_name': '',
            'subject_type': '',
            'subject_id': '',
            'causer_id': '',
            'updated_at': '',
            'created_at': ''
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class AdvisoryModel of Backbone Model
* @author TuProyecto || Desarrollador : @danielo
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.AdvisoryModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('mentoria.mentores.index') );
        },
        idAttribute: 'codigo_usuario',
        defaults: {

        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class AgreementModel of Backbone Model
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.AgreementModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('marketplace.transacciones.acuerdo.index') );
        },
        idAttribute: 'codigo_acuerdo_compra',
        defaults: {
        	//
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class ArticleModel of Backbone Model
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.ArticleModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('contenido.index') );
        },
        idAttribute: 'codigo_contenido',
        defaults: {
            'nombre_contenido': '',
            'imagen_contenido': '',
            'texto_contenido' : '',
            'resumen_contenido': '',
            'url_contenido': '',
            'imagen_contenido': '',
            'fuente_contenido': '',
            'landing_contenido': '',
            'privacidad_contenido': '',
            'titulo_facebook_contenido': '',
            'descripcion_facebook_contenido': '',
            'imagen_facebook_contenido': '',
            'titulo_twitter_contenido': '',
            'descripcion_twitter_contenido': '',
            'imagen_twitter_contenido': '',
            'tags': ''
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class AssignmentModel of Backbone Model
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.AssignmentModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('asignacion.index') );
        },
        idAttribute: 'codigo_asignacion_jurado',
        defaults: {
            'codigo_registro_fase_usuario': 0,
            'codigo_convocatoria': 0,
            'nombre_usuario': '',
            'fecha_asignacion_jurado': '',
            'nombre_estado': '',
            'correo_electronico': '',
            'fecha_evaluacion_jurado': '',
            'lugar_evaluacion_jurado': ''
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        }
    });

})(this, this.document);

/**
 * Class CourseContentModel of Backbone Model
 * @author TuProyecto || Desarrollador : @brahian0701
 * @link http://TuProyecto.com
 */

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.AttachmentPhaseModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('convocatoria.fase.recurso.index') );
        },
        idAttribute: 'codigo_adjunto',
        defaults: {
            'direccion_adjunto': '',
            'nombre_adjunto': '',
            'codigo_adjunto_fase': '',
            'descripcion_adjunto_fase': ''
        },

        /**
         * Constructor Method
         * @param Object attrs, model attributes
         * @param Object opts, model Options
         */
        initialize: function(attrs, opts){
            //
        },

        /**
         * validate attributes model in the change
         * @param Object. modified attributes model
         */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class AttachmentModel of Backbone Model
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.AttachmentModel = Backbone.Model.extend({

         urlRoot: function () {
             return window.Misc.urlFull( Route.route('adjuntos.index') );
         },
         idAttribute: 'codigo_adjunto',
         defaults: {
        	'codigo_tipo_adjunto': 1,
            'direccion_adjunto': '',
            'privacidad_adjunto': '',
            'nombre_adjunto': '',
            'codigo_privacidad_contenido': '',
            'fecha_adjunto': '',
             'codigo_convocatoria': ''
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class BenefitEventModel of Backbone Model
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.BenefitEventModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('beneficio.index') );
        },
        idAttribute: 'codigo_beneficio_evento',
        defaults: {
            'nombre_beneficio_evento': '',
            'codigo_estado': ''
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class CategoryProductModel of Backbone Model
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.CategoryProductModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('categoriaproducto.index') );
        },
        idAttribute: 'codigo_categoria_prod_insti',
        defaults: {
            'codigo_categoria_producto': 0,
            'nombre_categoria_producto': ''
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {
            
        }
    });

})(this, this.document);

/**
* Class CategoryProgramModel of Backbone Model
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.CategoryProgramModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('convocatoria.categoria.index') );
        },
        idAttribute: 'codigo_categoria_proceso',
        defaults: {
            'nombre_categoria_proceso': '',
            'descripcion_categoria_proceso' : ''
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class ChannelModel of Backbone Model
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.ChannelModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('comunidad.canal.index') );
        },
        idAttribute: 'codigo_canal',
        defaults: {
            'codigo_estado': '',
            'codigo_institucion': '',
            'nombre_canal': '',
            'descripcion_canal': '',
            'canal_abierto': '',
            'canal_defecto': '',
            'tipo_canal': '',
            'codigo_categoria_canal': ''
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class ChannelCategoryModel of Backbone Model
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.ChannelCategoryModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('comunidad.categoria.index') );
        },
        idAttribute: 'codigo_categoria_canal',
        defaults: {
            'nombre_categoria_canal': '',
            'codigo_estado': '',
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class ChannelContentModel of Backbone Model
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.ChannelContentModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('contenidocanal.index') );
        },
        idAttribute: 'codigo_contenido_canal',
        defaults: {
        	//
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class CommitmentModel of Backbone Model
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.CommitmentModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('convocatoria.fase.compromiso.index') );
        },
        idAttribute: 'codigo_registro_fase_usuario',
        defaults: {
            'codigo_carta_compormiso_compra': 0,
            'codigo_usuario': 0,
            'codigo_estado': 0,
            'fecha_carta_compormiso_compra': '',
            'nombre_empresa': '',
            'nombre_representante_legal': '',
            'apellidos_representante_legal': '',
            'identificacion_rep_legal': 0,
            'ciudad_expedicion_id_rep_legal': '',
            'ciudad_empresa': '',
        	'nit_empresa': 0,
            'tipo_usuario': ''
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {
            
        }
    });

})(this, this.document);

/**
* Class CourseModel of Backbone Model
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.CourseModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('curso.index') );
        },
        idAttribute: 'codigo_curso',
        defaults: {
            'nombre_curso': '',
            'descripcion_curso': '',
            'fecha_apertura_curso': '',
            'fecha_cierre_curso': '',
            'codigo_categoria_curso': '',
            'imagen_curso' : '',
            'codigo_orientacion_curso': '',
            'codigo_privacidad_contenido': '',
            'tipo_curso': '',
            'url_curso': '',
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class CourseContentModel of Backbone Model
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.CourseContentModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('curso.tema.contenido.index') );
        },
        idAttribute: 'codigo_contenido_curso',
        defaults: {
        	'titulo_contenido_curso': '',
        	'direccion_adjunto': '',
        	'tipo_contenido_curso': '',
        	'codigo_tipo_adjunto': ''
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class CourseThemeModel of Backbone Model
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.CourseThemeModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('curso.tema.index') );
        },
        idAttribute: 'codigo_tema_curso',
        defaults: {
        	'codigo_estado': '',
        	'nombre_tema_curso': '',
        	'objetivo_tema_curso': '',
        	'url_tema_curso': '',
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class DashboardModel of Backbone Model
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.DashboardModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('dashboard.index') );
        },
        idAttribute: 'codigo_dashboard',
        defaults: {
            //
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class DiscussionCommentModel of Backbone Model
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.DiscussionCommentModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('discusion.comentario.index') );
        },
        idAttribute: 'codigo_comentario',
        defaults: {
            'codigo_discucion': 0,
            'texto_comentario': '',
            'imagen_usuario': '',
            'nickname_usuario': '',
            'contador_like': 0,            
            'fecha_comentario': '',
            'hora_comentario': '',
            'srcparams': '',
            'nombre_usuario': '',
            'owner': false,
            'id_comentario': 0,
            'url_profile': ''
        },

        /**
        * Constructor Method
        */
        initialize: function(attrs, opts){

        },
    });

})(this, this.document);

/**
* Class DiscussionMentorModel of Backbone Model
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.DiscussionMentorModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('mentoria.discusion.index') );
        },
        idAttribute: 'codigo_discucion',
        defaults: {
            codigo_usuario: 0,
            contador_comentarios_discucion: 0,
            contador_like: 0,
            fecha_discusion: '',
            imagen_usuario: '',
            nickname_usuario: '',
            nombre_usuario: '',
            texto_discucion: ''
        },

        /**
        * Constructor Method
        */
        initialize: function(attrs, opts){

        },
    });

})(this, this.document);

/**
* Class DiscussionSaleAgreementModel extends of Backbone Model
* @author TuProyecto || Desarrollador : @krobing
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.DiscussionSaleAgreementModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('marketplace.transacciones.discusion.index') );
        },
        idAttribute: 'codigo_discucion',
        defaults: {
            'id_discucion': 0,
            'codigo_estado': 0,
            'codigo_usuario': 0,
            'texto_discucion': '',
            'contador_comentarios_discucion': 0,
            'contador_like': 0,
            'nickname_usuario': '',
            'imagen_usuario': '',
            'nombre_usuario': '',
            'fecha_discusion': '',
            'srcparams': '',
            'url_profile': '',
            'origin': '',
            'url_discusion': ''
        }
    });

})(this, this.document);

/**
* Class DocumenterModel of Backbone Model
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.DocumenterModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('convocatoria.fase.documentador.index') );
        },
        idAttribute: 'codigo_registro_fase_usuario',
        defaults: {
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class EvaluationModel of Backbone Model
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.EvaluationModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('evaluacion.index') );
        },
        idAttribute: 'codigo_evaluacion_emprendimiento',
        defaults: {
            'nombre_evaluacion_emprendimiento': '',
            'descripcion_evaluacion_emprendimiento': ''
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class EvaluationAssignmentModel extend of Backbone Model
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.EvaluationAssignmentModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('evaluacion.asignacion.index') );
        },
        idAttribute: 'codigo_registro_fase_usuario',
        defaults: {
            // 
        },

        /**
        * Constructor Method
        */
        initialize: function(attrs, opts){
            
        }
    });

})(this, this.document);

/**
* Class EvaluationPurchaseModel of Backbone Model
* @author TuProyecto || Desarrollador : @danielortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.EvaluationPurchaseModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('marketplace.transacciones.evaluacion.index') );
        },
        idAttribute: 'codigo_evaluacion_compra',
        defaults: {
            'codigo_compra' : '',
            'cometario_evaluacion_compra': '',
            'itemsevaluacion': [],
            'answers': [],
            'entregables': []
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class EventModel of Backbone Model
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.EventModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('evento.index') );
        },
        idAttribute: 'codigo_evento',
        defaults: {
            'nombre_evento': '',
            'descripcion_evento': '',
            'fecha_evento': '',
            'lugar_evento': '',
            'hora_inicio_evento' : '',
            'hora_fin_evento': '',
            'codigo_calendario': '',
            'fecha_fin_evento': '',
            'codigo_ciudad': '',
            'url_evento_organizador': '',
            'codigo_privacidad_contenido': '',
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class EventAssistControlModel of Backbone Model
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.EventAssistControlModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('evento.asistencia.index') );
        },
        idAttribute: 'codigo_asistencia_sesion',
        defaults: {
            //
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class BenefitEventListModel of Backbone Model
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.BenefitEventListModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('evento.beneficio.index') );
        },
        idAttribute: 'codigo_lista_ben_even',
        defaults: {
            'codigo_beneficio_evento': '',
            'nombre_beneficio_evento': '',
            'codigo_evento': '',
            'codigo_estado': ''
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class EventOrganizerModel of Backbone Model
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.EventOrganizerModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('evento.organizador.index') );
        },
        idAttribute: 'codigo_organizador_evento',
        defaults: {
            nombre_patrocinador: '',
            codigo_patrocinador: '',
            codigo_evento: ''
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class EventParticipantModel of Backbone Model
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.EventParticipantModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('evento.participante.index') );
        },
        idAttribute: 'codigo_usuario_evento',
        defaults: {
            //
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class FormModel of Backbone Model
* @author TuProyecto || Desarrollador : @danielo
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.FormModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('formulario.index') );
        },
        idAttribute: 'codigo_encuesta',
        defaults: {
            'nombre_encuesta': '',
            'descripcion_encuesta': '',
            'imagen_encuesta': '',
            'label_boton_finalizar_encuesta' : '',
            'color_fondo_encuesta': '',
            'color_encuesta': '',
            'respuesta_encuesta': '',
            'tipo_paginacion_encuesta': '',
            'codigo_version_encuesta': '',
            'paginacion_encuesta': 1,
            'versions': []
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class FormQuestionModel of Backbone Model
* @author TuProyecto || Desarrollador : @danielo
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.FormQuestionModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('formulario.pregunta.index') );
        },
        idAttribute: 'codigo_pregunta_encuesta',
        defaults: {
            codigo_pregunta_encuesta: null,
            codigo_grupo_pregunta_encuesta: null,
            codigo_opcion_encuesta: null,
            numero_pregunta_encuesta: null,
            opciones: [],
            options: [],
            pregunta_padre: null,
            texto_pregunta_encuesta: '',
            texto_opcional_pregunta: '',
            tipo_campo_pregunta: null,
            tipo_pregunta_encuesta: null,
            clase_pregunta_encuesta: null
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class FormQuestionGroupModel of Backbone Model
* Class FormQuestionGroupModel of Backbone Model
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.FormQuestionGroupModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('formulario.grupo.index') );
        },
        idAttribute: 'codigo_grupo_pregunta_encuesta',
        defaults: {
            codigo_encuesta: null,
            nombre_grupo_pregunta_encuesta: '',
            desc_grupo_pregunta_encuesta: '',
            pagina_grupo_pregunta: null
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
 * Class FormQuestionGroupModel of Backbone Model
 * Class FormQuestionGroupModel of Backbone Model
 * @author TuProyecto || Desarrollador : @brahian0701
 * @link http://TuProyecto.com
 */

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.FormSubquestionModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('formulario.subpreguntas.index') );
        },
        idAttribute: 'codigo_subpregunta_encuesta',
        defaults: {
            codigo_pregunta_encuesta: null,
            cor_codigo_pregunta_encuesta: null,
            codigo_opcion_encuesta: null,
            codigo_version_encuesta: null,
            codigo_pagina_pregunta_encuesta: null
        },

        /**
         * Constructor Method
         * @param Object attrs, model attributes
         * @param Object opts, model Options
         */
        initialize: function(attrs, opts){
            //
        },

        /**
         * validate attributes model in the change
         * @param Object. modified attributes model
         */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class FormVersionModel of Backbone Model
* @author TuProyecto || Desarrollador : @danielo
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.FormVersionModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('formulario.version.index') );
        },
        idAttribute: 'codigo_version_encuesta',
        defaults: {
            //
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class ForumModel of Backbone Model
* @author TuProyecto || Desarrollador : @danielo
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.ForumModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('foro.index') );
        },
        idAttribute: 'codigo_foro',
        defaults: {

        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class ForumCategoryModel of Backbone Model
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.ForumCategoryModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('foro.categoria.index') );
        },
        idAttribute: 'codigo_categoria_foro',
        defaults: {
            'nombre_categoria_foro': null
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class IndustryModel of Backbone Model
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.IndustryModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('entidad.industria.index') );
        },
        idAttribute: 'codigo_categoria_proyecto',
        defaults: {
            'nombre_categoria_proyecto': '',
            'descripcion_categoria_proyecto': ''
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class InstitutionModel of Backbone Model
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.InstitutionModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('institucion.index') );
        },
        idAttribute: 'codigo_institucion',
        defaults: {
            'codigo_institucion': '',
            'parametros' : [],
            'parametrosPlataforma' : [],
            'meta' : [],
            'modulo' : [],
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class ManagementModel of Backbone Model
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.ManagementModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('reportes.gestion.index') );
        },
        idAttribute: 'key',
        defaults: {
            //
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class MarketplaceAssignmentModel extends of Backbone Model
* @author TuProyecto || Desarrollador : @krobing
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.MarketplaceAssignmentModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('marketplace.asignaciones.index') );
        },
        idAttribute: 'codigo_asignacion_mp',
        defaults: {
            'codigo_registro_fase_usuario' : 0,
            'fecha_asignacion_mp' : '',
            'nombre_usuario' : '',
            'correo_electronico' : '',
            'codigo_estado' : null,
            'nombre_estado' : 0,
            'codigo_registro_fase_usuario' : 0
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * Validate attributes
        * @param Object attrs
        * @param Object opts
        */
        validate: function(attrs, opts) {
            // if (!attrs.codigo_asignacion_mp) {
            //     return "El codigo de la asignación no esta asignado";
            // }
        }
    });

})(this, this.document);

/**
* Class MarketplaceAssignmentModel extends of Backbone Model
* @author TuProyecto || Desarrollador : @krobing
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.MarketplaceVoucherModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('marketplace.vouchers.index') );
        },
        idAttribute: 'codigo_detalle_voucher',
        defaults: {
            'nombre_usuario' : '',
            'correo_electronico' : '',
            'nombre_entidad' : '',
            'valor_detalle_voucher' : 0,
            'saldo_detalle_voucher' : 0,
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },
    });

})(this, this.document);

/**
 * Class MentorModel of Backbone Model
 * @author TuProyecto || Desarrollador : @xindykatalina
 * @link http://TuProyecto.com
 */

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.MentorModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('mentoria.mentorprofile.index') );
        },
        idAttribute: 'codigo_usuario',
        defaults: {
            'nombre_usuario': '',
            'id_usuario': 0,
            'codigo_persona': 0,
            'experiencia_usuario': '',
            'forma_ayuda_mentoria': '',
            'nombre_especialidad': '',
            'codigo_especialidad': 0,
            'codigo_especialidad_destaca':0,
            'imagen_usuario': '',
            'nickname_usuario': '',
            'url_profile': '',
            'nombre_ciudad': '',
            'nombre_pais': '',
            'institucion': '',
            'owner': false,
            'specialties': []
        },

        /**
         * Constructor Method
         * @param Object attrs, model attributes
         * @param Object opts, model Options
         */
        initialize: function(attrs, opts){
            //
        },

        /**
         * validate attributes model in the change
         * @param Object. modified attributes model
         */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class MentoringModel of Backbone Model
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.MentoringModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('mentoria.index') );
        },
        idAttribute: 'codigo_asesoria',
        defaults: {
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class MenuModel of Backbone Model
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.MenuModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('menu.index') );
        },
        idAttribute: 'codigo_menu_institucion',
        defaults: {
            'codigo_menu': 0,
            'nombre_item_menu': '',
            'tipo_enlace_menu_institucion': '',
            'menu_padre': '',
            'icono_menu_item': '',
            'ruta_menu_institucion': '',
            'descripcion_menu_item': '',
            'tipo_menu_institucion': 0 
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {
            
        }
    });

})(this, this.document);
/**
* Class ModulePermissionModel of Backbone Model
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.ModulePermissionModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('rol.permiso.index') );
        },
        idAttribute: 'codigo_permiso_modulo',
        defaults: {
            //
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class NotificationOutputModel extend of Backbone Model
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.NotificationOutputModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('notificacion.output.index') );
        },
        idAttribute: 'codigo_notificacion',
        defaults: {
            //
        }
    });

})(this, this.document);

/**
* Class OccupationModel of Backbone Model
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.OccupationModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('usuario.ocupacion.index') );
        },
        idAttribute: 'codigo_ocupacion_persona',
        defaults: {
            'nombre_ocupacion_persona': ''
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class OptionQuestionModel of Backbone Model
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.OptionQuestionModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('formulario.pregunta.opcion.index') );
        },
        idAttribute: 'codigo_opcion_encuesta',
        defaults: {
            //
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class OrganizerModel of Backbone Model
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.OrganizerModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('patrocinador.index') );
        },
        idAttribute: 'codigo_patrocinador',
        defaults: {
            'nombre_evento': '',
            'imagen_patrocinador': ''
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
 * Class PagesModel of Backbone Model
 * @author TuProyecto || Desarrollador : @backend01
 * @link http://TuProyecto.com
 */

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {
    app.PagesModel = Backbone.Model.extend({
        urlRoot: function () {
            return window.Misc.urlFull( Route.route('formulario.paginas.index') );
        },
        idAttribute: 'codigo_pagina_encuesta',
        defaults: {
            'codigo_estado': 1,
            'codigo_encuesta': '',
            'pagina_grupo_encuesta': '',
        },

        /**
         * Constructor Method
         * @param Object attrs, model attributes
         * @param Object opts, model Options
         */
        initialize: function(attrs, opts){
            //
        },

        /**
         * validate attributes model in the change
         * @param Object. modified attributes model
         */
        validate: function (attrs) {

        }
    })
})(this, this.document);

/**
* Class ParticipantProgramModel extend of Backbone Model
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.ParticipantProgramModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('convocatoria.usuario.index') );
        },
        idAttribute: 'codigo_registro_fase_usuario',
        defaults: {
            'nombre_usuario': '',
            'imagen_usuario': '',
            'correo_electronico': '',
            'nombre_entidad': '',
            'codigo_orientacion_convocatoria': 0,
            'visualizacion_usuario': false,
            'codigo_convocatoria': 0,
            'codigo_registro_fase_usuario': 0,
            'total_evaluation': 0,
            'codigo_usuario': 0,
            'approved': false,
            'codigo_estado': 0
        },

        /**
        * Constructor Method
        */
        initialize: function(attrs, opts){
            
        }
    });

})(this, this.document);

/**
* Class PhaseModel of Backbone Model
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.PhaseModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('convocatoria.fase.index') );
        },
        idAttribute: 'codigo_fase',
        defaults: {
            'nombre_fase': '',
            'codigo_evaluacion_emprendimiento': '',
            'codigo_privacidad_contenido': '',
            'descripcion_fase': '',
            'fase_cancelacion': '',
            'fase_entidad_editable': '',
            'fase_registro': '',
            'fecha_fin_fase': '',
            'fecha_inicio_fase': '',
            'rango_inferior_evaluacion': '',
            'rango_superior_evaluacion': '',
            'resumen_fase': '',
            'url_fase': '',
            'asignacion_especialidad': '',
            'numero_maximo_evaluadores': '',
            'edicion_formulario_registro': '',
            'fecha_edicion_formulario_registro': '',
            'codigo_adjunto': '',
            'codigo_tipo_adjunto': '',
            'direccion_adjunto': '',
            'nombre_adjunto': '',
            'codigo_recurso_fase': '',
            'nombre_recurso_fase': '',
            'descripcion_adjunto_fase': '',
            'codigo_estado': '',
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class ProductModel of Backbone Model
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.ProductModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('marketplace.index') );
        },
        idAttribute: 'codigo_producto',
        defaults: {
            'nombre_producto' : '',
            'nombre_estado' : ''
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {
            
        }
    });

})(this, this.document);

/**
* Class ProfessionModel of Backbone Model
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.ProfessionModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('usuario.profesion.index') );
        },
        idAttribute: 'codigo_profesion_persona',
        defaults: {
            'nombnre_profesion_persona': ''
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class ProfessionChannelModel of Backbone Model
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.ProfessionChannelModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('comunidad.canal.profesion.index') );
        },
        idAttribute: 'codigo_vinculo_canal',
        defaults: {
            //
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class ProgramModel of Backbone Model
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.ProgramModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('convocatoria.index') );
        },
        idAttribute: 'codigo_convocatoria',
        defaults: {
            'codigo_usuario': '',
            'url_convocatoria': '',
            'nombre_convocatoria' : '',
            'imagen_convocatoria' : '',
            'banner_convocatoria' : '',
            'contador_inscritos' : 0,
            'descripcion_convocatoria' : '',
            'resumen_convocatoria' : '',
            'tipo_convocatoria': '',
            'url_externa_convocatoria': '',
            'terminos_convocatoria' : '',
            'politicas_convocatoria' : '',
            'codigo_orientacion_convocatoria': 0,
            'fecha_cierre_registro': '',
            'fecha_cierre_convocatoria': '',
            'texto_boton': '',
            'permanente_convocatoria': '',
            'visualizacion_usuario': '',
            'evaluacion_convocatoria': '',
            'fases' : [],
            'documentos' : [],
            'registered': false,
            'registered_entity': false,
            'opened': false,
            'codigo_estado': 0,
            'contador_like': 0,
            'srcparams': '',
            'userentitys': [],
            'type_user': 0,
            'url_encuesta': '',
            'codigo_etapa_proyecto': '',
            'seg_codigo_usuario': '',
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class ProjectModel of Backbone Model
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.ProjectModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('entidad.index') );
        },
        idAttribute: 'id',
        defaults: {
            'biografia_usuario': '',
            'imagen_usuario': ''
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class ProjectStageModel of Backbone Model
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.ProjectStageModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('entidad.etapa.index') );
        },
        idAttribute: 'codigo_etapa_proyecto',
        defaults: {
            'nombre_etapa_proyecto': '',
            'descripcionetapa_proyecto': ''
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class PromotionModel of Backbone Model
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.PromotionModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('marketplace.promociones.index') );
        },
        idAttribute: 'codigo_promocion',
        defaults: {
            fecha_inicio_promocion: '',
            fecha_fin_promocion: '',
            imagen_promocion: '',
            tipo_promocion: 0,
            descripcion_promocion: '',
            codigo_usuario_institucion: 0
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
           //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class PublishModel extend of Backbone Model
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.PublishModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('comunidad.publicacion.index') );
        },
        idAttribute: 'codigo_muro',
        defaults: {
            //
        }
    });

})(this, this.document);

/**
* Class EvaluationPurchaseModel of Backbone Model
* @author TuProyecto || Desarrollador : @danielortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.PurchaseModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('marketplace.compra.index') );
        },
        idAttribute: 'codigo_compra',
        defaults: {
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class ParticipantProgramModel extend of Backbone Model
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.ReportProgramModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('convocatoria.reporte.index') );
        },
        idAttribute: 'codigo_usuario',
        defaults: {
            'visualizacion_usuario': ''        
        },

        /**
        * Constructor Method
        */
        initialize: function(attrs, opts){
            
        }
    });

})(this, this.document);

/**
* Class ResultEvaluationModel of Backbone Model
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.ResultEvaluationModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('resultadoevaluacion.index') );
        },
        idAttribute: 'codigo_resultado_evaluacion',
        defaults: {
            'comentario_resultado_evaluacion': ''
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {
            
        }
    });

})(this, this.document);

/**
* Class RoleModel of Backbone Model
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.RoleModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('rol.index') );
        },
        idAttribute: 'id',
        defaults: {
            'title': '',
            'description': ''
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class RoleUserModel of Backbone Model
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.RoleUserModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('usuario.rol.index') );
        },
        idAttribute: 'id',
        defaults: {
            'title': '',
            'description': ''
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class SessionModel of Backbone Model
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.SessionModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('evento.sesion.index') );
        },
        idAttribute: 'codigo_sesion_evento',
        defaults: {
            'codigo_evento': '',
            'codigo_estado': '',
            'fecha_inicio_sesion': '',
            'fecha_fin_sesion': '',
            'hora_inicio_sesion': '',
            'hora_fin_sesion': '',
            'numero_sesion': ''
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class UserModel of Backbone Model
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.UserModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('usuario.index') );
        },
        idAttribute: 'codigo_usuario',
        defaults: {
            'nombre_usuario': '',
            'codigo_ciudad': '',
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class UserChannelModel of Backbone Model
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.UserChannelModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('comunidad.canal.usuario.index') );
        },
        idAttribute: 'codigo_canal_usuario',
        defaults: {
            //
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class UserNotificationModel of Backbone Model
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.UserNotificationModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('notificacion.usuario.index') );
        },
        idAttribute: 'codigo_usuario',
        defaults: {
            //
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class UsuarioProgramModel of Backbone Model
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.UsuarioProgramModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('convocatoria.registro.usuario.index') );
        },
        idAttribute: 'codigo_registro_convocatoria',
        defaults: {
            //
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class UserRoleModel of Backbone Model
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.UserRoleModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('rol.usuario.index') );
        },
        idAttribute: 'id',
        defaults: {
            //
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class VoucherModel of Backbone Model
* @author TuProyecto || Desarrollador : @danielo
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.VoucherModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('voucher.index') );
        },
        idAttribute: 'codigo_voucher',
        defaults: {
            'access_key': false
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class ActivitiesLogList extend of Backbone Collection
* @author TuProyecto || Desarrollador : @danielo
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.ActivitiesLogList = Backbone.PageableCollection.extend({
        mode: 'server',
        url: function() {
            return window.Misc.urlFull( Route.route('actividad.index') );
        },
        model: app.ActivityLogModel,
        state: {
            firstPage: 0,
            pageSize: 15 //number of records to show by page
        },

        queryParams: {
            totalPages: null,
            totalRecords: null,
            pageSize: "limit",
            currentPage: null,
            offset: function () { return this.state.currentPage * this.state.pageSize; }
        },

        /**
        * Constructor Method
        */
        initialize : function(){
        },

        /**
        * parse state of the paginator collection
        */
        parseState: function (resp, queryParams, state, options) {
            return {totalRecords: resp.total_entries};
        },

        /**
        * Return all the posts
        * @param Object resp, response of the server
        */
        parseRecords: function (resp) {
            return resp.items;
        }
   });

})(this, this.document);

/**
* Class ArticleList extend of Backbone Collection
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.ArticleList = Backbone.PageableCollection.extend({
        mode: 'server',
        url: function() {
            return window.Misc.urlFull( Route.route('contenido.index') );
        },
        model: app.ArticleModel,
        state: {
            firstPage: 0,
            pageSize: 15 //number of records to show by page
        },

        queryParams: {
            totalPages: null,
            totalRecords: null,
            pageSize: "limit",
            currentPage: null,
            offset: function () { return this.state.currentPage * this.state.pageSize; }
        },

        /**
        * Constructor Method
        */
        initialize : function(){
        },

        /**
        * parse state of the paginator collection
        */
        parseState: function (resp, queryParams, state, options) {
            return {totalRecords: resp.total_entries};
        },

        /**
        * Return all the posts
        * @param Object resp, response of the server
        */
        parseRecords: function (resp) {
            return resp.items;
        }
   });

})(this, this.document);

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.AssignmentList = Backbone.Collection.extend({

        url: function () {
            return window.Misc.urlFull( Route.route('asignacion.index') );
        },
        model: app.AssignmentModel,

        /**
        * Constructor Method
        */
        initialize : function(){
        }
   });

})(this, this.document);
/**
 * Class CourseContentList of Backbone Collection
 * @author TuProyecto || Desarrollador : @brahian0701
 * @link http://TuProyecto.com
 */

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.AttachmentPhaseList = Backbone.Collection.extend({

        url: function() {
            return window.Misc.urlFull( Route.route('convocatoria.fase.recurso.index') );
        },
        model: app.AttachmentPhaseModel,
        state: {
            firstPage: 0,
            pageSize: 15 //number of records to show by page
        },

        queryParams: {
            totalPages: null,
            totalRecords: null,
            pageSize: "limit",
            currentPage: null,
            offset: function () { return this.state.currentPage * this.state.pageSize; }
        },

        /**
         * Constructor Method
         */
        initialize : function(){
            //
        },

    });

})(this, this.document);

/**
* Class AttachmentList of Backbone Collection
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.AttachmentList = Backbone.Collection.extend({

        url: function() {
            return window.Misc.urlFull( Route.route('adjunto.index') );
        },
        model: app.AttachmentModel,
        state: {
            firstPage: 0,
            pageSize: 15 //number of records to show by page
        },

        queryParams: {
            totalPages: null,
            totalRecords: null,
            pageSize: "limit",
            currentPage: null,
            offset: function () { return this.state.currentPage * this.state.pageSize; }
        },

        /**
        * Constructor Method
        */
        initialize : function(){
            //
        },

   });

})(this, this.document);

/**
* Class CategoriesProgramList extend of Backbone Collection
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.CategoriesProgramList = Backbone.PageableCollection.extend({
        mode: 'server',
        url: function() {
            return window.Misc.urlFull( Route.route('convocatoria.categoria.index') );
        },
        model: app.CategoryProgramModel,
        state: {
            firstPage: 0,
            pageSize: 15 //number of records to show by page
        },

        queryParams: {
            totalPages: null,
            totalRecords: null,
            pageSize: "limit",
            currentPage: null,
            offset: function () { return this.state.currentPage * this.state.pageSize; }
        },

        /**
        * Constructor Method
        */
        initialize : function(){
        },

        /**
        * order by
        */
        // comparator: function(){
        // },

        /**
        * parse state of the paginator collection
        */
        parseState: function (resp, queryParams, state, options) {
            return {totalRecords: resp.total_entries};
        },

        /**
        * Return all the posts
        * @param Object resp, response of the server
        */
        parseRecords: function (resp) {
            return resp.items;
        }
   });

})(this, this.document);


//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.CategoryProductsList = Backbone.Collection.extend({

        url: function () {
            return window.Misc.urlFull( Route.route('categoriaproducto.index') );
        },
        model: app.CategoryProductModel,

        /**
        * Constructor Method
        */
        initialize : function(){
        }
   });

})(this, this.document);

/**
* Class ChannelProfessionsList extends of Backbone Collection
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.ChannelProfessionsList = Backbone.PageableCollection.extend({
        mode: 'server',
        url: function () {
            return window.Misc.urlFull( Route.route('comunidad.canal.profesion.index') );
        },
        model: app.ProfessionChannelModel,
        state: {
            firstPage: 0,
            pageSize: 15 //number of records to show by page
        },

        queryParams: {
            totalPages: null,
            totalRecords: null,
            pageSize: "limit",
            currentPage: null,
            offset: function () { return this.state.currentPage * this.state.pageSize; }
        },

        /**
        * Constructor Method
        */
        initialize : function() {
            //
        },

        /**
        * parse state of the paginator collection
        */
        parseState: function (resp, queryParams, state, options) {
            return {totalRecords: resp.total_entries};
        },

        /**
        * Return all the posts
        * @param Object resp, response of the server
        */
        parseRecords: function (resp) {
            return resp.items;
        }
   });

})(this, this.document);

/**
* Class ChannelList extends of Backbone Collection
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.ChannelList = Backbone.PageableCollection.extend({
        mode: 'server',
        url: function () {
            return window.Misc.urlFull( Route.route('comunidad.canal.index') );
        },
        model: app.ChannelModel,
        state: {
            firstPage: 0,
            pageSize: 15 //number of records to show by page
        },

        queryParams: {
            totalPages: null,
            totalRecords: null,
            pageSize: "limit",
            currentPage: null,
            offset: function () { return this.state.currentPage * this.state.pageSize; }
        },

        /**
        * Constructor Method
        */
        initialize : function() {
            //
        },

        /**
        * parse state of the paginator collection
        */
        parseState: function (resp, queryParams, state, options) {
            return {totalRecords: resp.total_entries};
        },

        /**
        * Return all the posts
        * @param Object resp, response of the server
        */
        parseRecords: function (resp) {
            return resp.items;
        }
   });

})(this, this.document);

/**
* Class ChannelsContentList of Backbone Collection
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.ChannelsContentList = Backbone.Collection.extend({

        url: function() {
            return window.Misc.urlFull( Route.route('contenidocanal.index') );
        },
        model: app.ChannelContentModel,

        /**
        * Constructor Method
        */
        initialize : function(){
            //
        },

   });

})(this, this.document);

/**
* Class CourseContentList of Backbone Collection
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.CourseContentList = Backbone.Collection.extend({

        url: function() {
            return window.Misc.urlFull( Route.route('curso.tema.contenido.index') );
        },
        model: app.CourseContentModel,
        state: {
            firstPage: 0,
            pageSize: 15 //number of records to show by page
        },

        queryParams: {
            totalPages: null,
            totalRecords: null,
            pageSize: "limit",
            currentPage: null,
            offset: function () { return this.state.currentPage * this.state.pageSize; }
        },

        /**
        * Constructor Method
        */
        initialize : function(){
            //
        },

   });

})(this, this.document);

/**
* Class CourseList extend of Backbone Collection
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.CourseList = Backbone.PageableCollection.extend({
        mode: 'server',
        url: function() {
            return window.Misc.urlFull( Route.route('curso.index') );
        },
        model: app.CourseModel,
        state: {
            firstPage: 0,
            pageSize: 15 //number of records to show by page
        },

        queryParams: {
            totalPages: null,
            totalRecords: null,
            pageSize: "limit",
            currentPage: null,
            offset: function () { return this.state.currentPage * this.state.pageSize; }
        },

        /**
        * Constructor Method
        */
        initialize : function(){
        },

        /**
        * parse state of the paginator collection
        */
        parseState: function (resp, queryParams, state, options) {
            return {totalRecords: resp.total_entries};
        },

        /**
        * Return all the posts
        * @param Object resp, response of the server
        */
        parseRecords: function (resp) {
            return resp.items;
        }
   });

})(this, this.document);

/**
* Class CourseThemeList extend of Backbone Collection
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.CourseThemeList = Backbone.Collection.extend({

        url: function() {
            return window.Misc.urlFull( Route.route('curso.tema.index') );
        },
        model: app.CourseThemeModel,
        state: {
            firstPage: 0,
            pageSize: 15 //number of records to show by page
        },

        queryParams: {
            totalPages: null,
            totalRecords: null,
            pageSize: "limit",
            currentPage: null,
            offset: function () { return this.state.currentPage * this.state.pageSize; }
        },

        /**
        * Constructor Method
        */
        initialize : function(){
        },

        /**
        * parse state of the paginator collection
        */
        parseState: function (resp, queryParams, state, options) {
            return {totalRecords: resp.total_entries};
        },

        /**
        * Return all the posts
        * @param Object resp, response of the server
        */
        parseRecords: function (resp) {
            return resp.items;
        }
   });

})(this, this.document);

/**
* Class DiscussionCommentsList extend of Backbone Collection
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

	app.DiscussionCommentsList = Backbone.PageableCollection.extend({

		mode: 'server',
		url: function (){
		   return window.Misc.urlFull( Route.route('discusion.comentario.index') );
		},
		model: app.DiscussionCommentModel,

		state: {
			firstPage: 0,
			pageSize: 15 //number of records to show by page
		},

		queryParams: {
			totalPages: null,
			totalRecords: null,
			pageSize: "limit",
			currentPage: null,
			offset: function () { return this.state.currentPage * this.state.pageSize; }
		},

		/**
		* Constructor Method
		*/
		initialize : function(){
		},

		/**
		* order by
		*/
		comparator: function(){
			// ordenamos por el atributo nombre
			// return cliente.get('nombre');
		},

		/**
		* parse state of the paginator collection
		*/
		parseState: function (resp, queryParams, state, options) {
			return {totalRecords: resp.total_entries};
		},

		/**
		* Return all the posts
		* @param Object resp, response of the server
		*/
		parseRecords: function (resp) {
			return resp.items;
		}
   });

})(this, this.document);

/**
* Class DiscussionMentoringList extend of Backbone Collection
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

	app.DiscussionMentoringList = Backbone.PageableCollection.extend({

		mode: 'server',
		url: function (){
		   return window.Misc.urlFull( Route.route('mentoria.discusion.index') );
		},
		model: app.DiscussionMentorModel,

		state: {
			firstPage: 0,
			pageSize: 15 //number of records to show by page
		},

		queryParams: {
			totalPages: null,
			totalRecords: null,
			pageSize: "limit",
			currentPage: null,
			offset: function () { return this.state.currentPage * this.state.pageSize; }
		},

		/**
		* Constructor Method
		*/
		initialize : function(){
		},

		/**
		* order by
		*/
		comparator: function(){
			// ordenamos por el atributo nombre
			// return cliente.get('nombre');
		},

		/**
		* parse state of the paginator collection
		*/
		parseState: function (resp, queryParams, state, options) {
			return {totalRecords: resp.total_entries};
		},

		/**
		* Return all the posts
		* @param Object resp, response of the server
		*/
		parseRecords: function (resp) {
			return resp.items;
		}
   });

})(this, this.document);

/**
* Class DiscussionSaleAgreementList extends of Backbone Collection
* @author TuProyecto || Desarrollador : @krobing
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

	app.DiscussionSaleAgreementList = Backbone.PageableCollection.extend({

		mode: 'server',
		url: function (){
		   return window.Misc.urlFull( Route.route('marketplace.transacciones.discusion.index') );
		},
		model: app.DiscussionSaleAgreementModel,

		state: {
			firstPage: 0,
			pageSize: 15 //number of records to show by page
		},

		queryParams: {
			totalPages: null,
			totalRecords: null,
			pageSize: "limit",
			currentPage: null,
			offset: function () { return this.state.currentPage * this.state.pageSize; }
		},

		/**
		* Constructor Method
		*/
		initialize : function(){
		},

		/**
		* parse state of the paginator collection
		*/
		parseState: function (resp, queryParams, state, options) {
			return {totalRecords: resp.total_entries};
		},

		/**
		* Return all the posts
		* @param Object resp, response of the server
		*/
		parseRecords: function (resp) {
			return resp.items;
		}
   });

})(this, this.document);

/**
* Class EvaluationAssignmentList extend of Backbone Collection
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.EvaluationAssignmentList = Backbone.PageableCollection.extend({

        mode: 'server',
        url: function (){
           return window.Misc.urlFull( Route.route('evaluacion.asignacion.index') );
        },
        model: app.EvaluationAssignmentModel,

        state: {
            firstPage: 0,
            pageSize: 20 //number of records to show by page
        },

        queryParams: {
            totalPages: null,
            totalRecords: null,
            pageSize: "limit",
            currentPage: null,
            offset: function () { return this.state.currentPage * this.state.pageSize; }
        },

        /**
        * Constructor Method
        */
        initialize : function(){
        },

        /**
        * order by
        */
        comparator: function(){
            // ordenamos por el atributo nombre
            // return cliente.get('nombre');
        },

        /**
        * parse state of the paginator collection
        */
        parseState: function (resp, queryParams, state, options) {
            return {totalRecords: resp.total_entries};
        },

        /**
        * Return all the posts
        * @param Object resp, response of the server
        */
        parseRecords: function (resp) {
            return resp.items;
        }
   });

})(this, this.document);

/**
* Class EvaluationList extend of Backbone Collection
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.EvaluationList = Backbone.PageableCollection.extend({
        mode: 'server',
        url: function() {
            return window.Misc.urlFull( Route.route('evaluacion.index') );
        },
        model: app.EvaluationModel,
        state: {
            firstPage: 0,
            pageSize: 15 //number of records to show by page
        },

        queryParams: {
            totalPages: null,
            totalRecords: null,
            pageSize: "limit",
            currentPage: null,
            offset: function () { return this.state.currentPage * this.state.pageSize; }
        },

        /**
        * Constructor Method
        */
        initialize : function(){
        },

        /**
        * order by
        */
        // comparator: function(){
        // },

        /**
        * parse state of the paginator collection
        */
        parseState: function (resp, queryParams, state, options) {
            return {totalRecords: resp.total_entries};
        },

        /**
        * Return all the posts
        * @param Object resp, response of the server
        */
        parseRecords: function (resp) {
            return resp.items;
        }
   });

})(this, this.document);

/**
* Class EventBenefitsList extend of Backbone Collection
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.EventBenefitsList = Backbone.Collection.extend({

        url: function() {
            return window.Misc.urlFull( Route.route('evento.beneficio.index') );
        },
        model: app.BenefitEventListModel,
        state: {
            firstPage: 0,
            pageSize: 15 //number of records to show by page
        },

        queryParams: {
            totalPages: null,
            totalRecords: null,
            pageSize: "limit",
            currentPage: null,
            offset: function () { return this.state.currentPage * this.state.pageSize; }
        },

        /**
        * Constructor Method
        */
        initialize : function(){
        },

        /**
        * parse state of the paginator collection
        */
        parseState: function (resp, queryParams, state, options) {
            return {totalRecords: resp.total_entries};
        },

        /**
        * Return all the posts
        * @param Object resp, response of the server
        */
        parseRecords: function (resp) {
            return resp.items;
        }
   });

})(this, this.document);

/**
* Class EventOrganizersList extends of Backbone Collection
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.EventOrganizersList = Backbone.Collection.extend({
        url: function () {
            return window.Misc.urlFull( Route.route('evento.organizador.index') );
        },
        model: app.EventOrganizerModel
   });

})(this, this.document);

/**
* Class EventSessionsList extend of Backbone Collection
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.EventSessionsList = Backbone.Collection.extend({

        url: function() {
            return window.Misc.urlFull( Route.route('evento.sesion.index') );
        },
        model: app.SessionModel,
        state: {
            firstPage: 0,
            pageSize: 15 //number of records to show by page
        },

        queryParams: {
            totalPages: null,
            totalRecords: null,
            pageSize: "limit",
            currentPage: null,
            offset: function () { return this.state.currentPage * this.state.pageSize; }
        },

        /**
        * Constructor Method
        */
        initialize : function(){
        },

        /**
        * parse state of the paginator collection
        */
        parseState: function (resp, queryParams, state, options) {
            return {totalRecords: resp.total_entries};
        },

        /**
        * Return all the posts
        * @param Object resp, response of the server
        */
        parseRecords: function (resp) {
            return resp.items;
        }
   });

})(this, this.document);

/**
* Class FormQuestionGroupsList extends of Backbone Collection
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.FormQuestionGroupsList = Backbone.Collection.extend({
        mode: 'server',
        url: function () {
            return window.Misc.urlFull( Route.route('formulario.grupo.index') );
        },
        model: app.FormQuestionGroupModel,
        state: {
            //
        },

        /**
        * Constructor Method
        */
        initialize : function(){
        }
   });

})(this, this.document);

/**
* Class FormQuestionsList extends of Backbone Collection
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.FormQuestionsList = Backbone.PageableCollection.extend({
        mode: 'server',
        url: function () {
            return window.Misc.urlFull( Route.route('formulario.pregunta.index') );
        },
        model: app.FormQuestionModel,
        state: {
            firstPage: 0,
            pageSize: 15 //number of records to show by page
        },

        queryParams: {
            totalPages: null,
            totalRecords: null,
            pageSize: "limit",
            currentPage: null,
            offset: function () { return this.state.currentPage * this.state.pageSize; }
        },

        /**
        * Constructor Method
        */
        initialize : function(){
        },

        /**
        * parse state of the paginator collection
        */
        parseState: function (resp, queryParams, state, options) {
            return {totalRecords: resp.total_entries};
        },

        /**
        * Return all the posts
        * @param Object resp, response of the server
        */
        parseRecords: function (resp) {
            return resp.items;
        }
   });

})(this, this.document);

/**
 * Class FormQuestionGroupsList extends of Backbone Collection
 * @author TuProyecto || Desarrollador : @brahian0701
 * @link http://TuProyecto.com
 */

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.FormSubquestionsList = Backbone.Collection.extend({
        mode: 'server',
        url: function () {
            return window.Misc.urlFull( Route.route('formulario.subpreguntas.index') );
        },
        model: app.FormSubquestionModel,
        state: {
            //
        },

        /**
         * Constructor Method
         */
        initialize : function(){
        }
    });

})(this, this.document);

/**
* Class FormVersionsList extends of Backbone Collection
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.FormVersionsList = Backbone.Collection.extend({
        url: function () {
            return window.Misc.urlFull( Route.route('formulario.version.index') );
        },
        model: app.FormVersionModel
   });

})(this, this.document);

/**
* Class ForumCategoriesList extend of Backbone Collection
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.ForumCategoriesList = Backbone.PageableCollection.extend({
        mode: 'server',
        url: function() {
            return window.Misc.urlFull( Route.route('foro.categoria.index') );
        },
        model: app.ForumCategoryModel,
        state: {
            firstPage: 0,
            pageSize: 15 //number of records to show by page
        },

        queryParams: {
            totalPages: null,
            totalRecords: null,
            pageSize: "limit",
            currentPage: null,
            offset: function () { return this.state.currentPage * this.state.pageSize; }
        },

        /**
        * Constructor Method
        */
        initialize : function(){
        },

        /**
        * order by
        */
        // comparator: function(){
        // },

        /**
        * parse state of the paginator collection
        */
        parseState: function (resp, queryParams, state, options) {
            return {totalRecords: resp.total_entries};
        },

        /**
        * Return all the posts
        * @param Object resp, response of the server
        */
        parseRecords: function (resp) {
            return resp.items;
        }
   });

})(this, this.document);

/**
* Class IndustriesList extend of Backbone Collection
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.IndustriesList = Backbone.PageableCollection.extend({
        mode: 'server',
        url: function() {
            return window.Misc.urlFull( Route.route('entidad.industria.index') );
        },
        model: app.IndustryModel,
        state: {
            firstPage: 0,
            pageSize: 15 //number of records to show by page
        },

        queryParams: {
            totalPages: null,
            totalRecords: null,
            pageSize: "limit",
            currentPage: null,
            offset: function () { return this.state.currentPage * this.state.pageSize; }
        },

        /**
        * Constructor Method
        */
        initialize : function(){
        },

        /**
        * parse state of the paginator collection
        */
        parseState: function (resp, queryParams, state, options) {
            return {totalRecords: resp.total_entries};
        },

        /**
        * Return all the posts
        * @param Object resp, response of the server
        */
        parseRecords: function (resp) {
            return resp.items;
        }
   });

})(this, this.document);

/**
* Class InstitutionList extend of Backbone Collection
* @author TuProyecto || Desarrollador : @backend01
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.InstitutionList = Backbone.Collection.extend({
        url: function() {
            return window.Misc.urlFull( Route.route('institucion.index') );
        },
        model: app.InstitutionModel,
        state: {
            firstPage: 0,
            pageSize: 15 //number of records to show by page
        },

        queryParams: {
            totalPages: null,
            totalRecords: null,
            pageSize: "limit",
            currentPage: null,
            offset: function () { return this.state.currentPage * this.state.pageSize; }
        },

        /**
        * Constructor Method
        */
        initialize : function(){
            //
        },
   });

})(this, this.document);

/**
* Class MarketplaceAssignmentList extends of Backbone Collection
* @author TuProyecto || Desarrollador : @krobing
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.MarketplaceAssignmentList = Backbone.Collection.extend({

        url: function () {
            return window.Misc.urlFull( Route.route('marketplace.asignaciones.index') );
        },
        model: app.MarketplaceAssignmentModel,

        /**
        * Constructor Method
        */
        initialize : function() {
            //
        }
   });

})(this, this.document);

/**
* Class MentoringList extend of Backbone Collection
* @author TuProyecto || Desarrollador : @danielo
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.MentoringList = Backbone.PageableCollection.extend({
        mode: 'server',
        url: function() {
            return window.Misc.urlFull( Route.route('mentoria.index') );
        },
        model: app.MentoringModel,
        state: {
            firstPage: 0,
            pageSize: 15 //number of records to show by page
        },

        queryParams: {
            totalPages: null,
            totalRecords: null,
            pageSize: "limit",
            currentPage: null,
            offset: function () { return this.state.currentPage * this.state.pageSize; }
        },

        /**
        * Constructor Method
        */
        initialize : function(){
        },

        /**
        * parse state of the paginator collection
        */
        parseState: function (resp, queryParams, state, options) {
            return {totalRecords: resp.total_entries};
        },

        /**
        * Return all the posts
        * @param Object resp, response of the server
        */
        parseRecords: function (resp) {
            return resp.items;
        }
   });

})(this, this.document);

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.MenuList = Backbone.Collection.extend({

        url: function () {
        	return window.Misc.urlFull( Route.route('menu.index') );
        },
        model: app.MenuModel,

        /**
        * Constructor Method
        */
        initialize : function(){
        }
   });

})(this, this.document);
/**
* Class ModulePermissionsList extends of Backbone Collection
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.ModulePermissionsList = Backbone.Collection.extend({
        url: function () {
            return window.Misc.urlFull( Route.route('rol.permiso.index') );
        },
        model: app.ModulePermissionModel,

        /**
        * Constructor Method
        */
        initialize : function(){
        },
   });

})(this, this.document);

/**
* Class OcupationsList extend of Backbone Collection
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.OcupationsList = Backbone.PageableCollection.extend({
        mode: 'server',
        url: function() {
            return window.Misc.urlFull( Route.route('usuario.ocupacion.index') );
        },
        model: app.OccupationModel,
        state: {
            firstPage: 0,
            pageSize: 15 //number of records to show by page
        },

        queryParams: {
            totalPages: null,
            totalRecords: null,
            pageSize: "limit",
            currentPage: null,
            offset: function () { return this.state.currentPage * this.state.pageSize; }
        },

        /**
        * Constructor Method
        */
        initialize : function(){
        },

        /**
        * parse state of the paginator collection
        */
        parseState: function (resp, queryParams, state, options) {
            return {totalRecords: resp.total_entries};
        },

        /**
        * Return all the posts
        * @param Object resp, response of the server
        */
        parseRecords: function (resp) {
            return resp.items;
        }
   });

})(this, this.document);

/**
* Class OptionsQuestionList extends of Backbone Collection
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.OptionsQuestionList = Backbone.Collection.extend({
        mode: 'server',
        url: function () {
            return window.Misc.urlFull( Route.route('formulario.pregunta.opcion.index') );
        },
        model: app.OptionQuestionModel,
        state: {
            //
        },

        /**
        * Constructor Method
        */
        initialize : function(){
        }
   });

})(this, this.document);

/**
 * Class PageList of Backbone Collection
 * @author TuProyecto || Desarrollador : @backend01
 * @link http://TuProyecto.com
 */

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {
    app.PageList = Backbone.Collection.extend({
        mode: 'server',
        url: function() {
            return window.Misc.urlFull( Route.route('formulario.index') );
        },
        model: app.PagesModel,
        state: {
            //
        },

        /**
         * Constructor Method
         */
        initialize : function(){
            //
        },
    })
})(this, this.document);

/**
* Class ParticipantProgramList extend of Backbone Collection
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.ParticipantProgramList = Backbone.PageableCollection.extend({

        mode: 'server',
        url: function (){
           return window.Misc.urlFull( Route.route('convocatoria.usuario.index') );
        },
        model: app.ParticipantProgramModel,

        state: {
            firstPage: 0,
            pageSize: 20 //number of records to show by page
        },

        queryParams: {
            totalPages: null,
            totalRecords: null,
            pageSize: "limit",
            currentPage: null,
            offset: function () { return this.state.currentPage * this.state.pageSize; }
        },

        /**
        * Constructor Method
        */
        initialize : function(){
        },

        /**
        * order by
        */
        comparator: function(){
            // ordenamos por el atributo nombre
            // return cliente.get('nombre');
        },

        /**
        * parse state of the paginator collection
        */
        parseState: function (resp, queryParams, state, options) {
            return {totalRecords: resp.total_entries};
        },

        /**
        * Return all the posts
        * @param Object resp, response of the server
        */
        parseRecords: function (resp) {
            return resp.items;
        }
   });

})(this, this.document);

/**
* Class ProductList extend of Backbone Collection
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.ProductList = Backbone.PageableCollection.extend({
        mode: 'server',
        url: function() {
            return window.Misc.urlFull( Route.route('marketplace.index') );
        },
        model: app.ProductModel,
        state: {
            firstPage: 0,
            pageSize: 15 //number of records to show by page
        },

        queryParams: {
            totalPages: null,
            totalRecords: null,
            pageSize: "limit",
            currentPage: null,
            offset: function () { return this.state.currentPage * this.state.pageSize; }
        },

        /**
        * Constructor Method
        */
        initialize : function(){
        },

        /**
        * order by
        */
        // comparator: function(){
        // },

        /**
        * parse state of the paginator collection
        */
        parseState: function (resp, queryParams, state, options) {
            return {totalRecords: resp.total_entries};
        },

        /**
        * Return all the posts
        * @param Object resp, response of the server
        */
        parseRecords: function (resp) {
            return resp.items;
        }
   });

})(this, this.document);

/**
* Class ProfessionsList extend of Backbone Collection
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.ProfessionsList = Backbone.PageableCollection.extend({
        mode: 'server',
        url: function() {
            return window.Misc.urlFull( Route.route('usuario.profesion.index') );
        },
        model: app.ProfessionModel,
        state: {
            firstPage: 0,
            pageSize: 15 //number of records to show by page
        },

        queryParams: {
            totalPages: null,
            totalRecords: null,
            pageSize: "limit",
            currentPage: null,
            offset: function () { return this.state.currentPage * this.state.pageSize; }
        },

        /**
        * Constructor Method
        */
        initialize : function(){
        },

        /**
        * parse state of the paginator collection
        */
        parseState: function (resp, queryParams, state, options) {
            return {totalRecords: resp.total_entries};
        },

        /**
        * Return all the posts
        * @param Object resp, response of the server
        */
        parseRecords: function (resp) {
            return resp.items;
        }
   });

})(this, this.document);

/**ProgramPhasesList
* Class ProgramPhasesList extend of Backbone Collection
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.ProgramPhasesList = Backbone.Collection.extend({

        url: function() {
            return window.Misc.urlFull( Route.route('convocatoria.fase.index') );
        },
        model: app.PhaseModel,
        state: {
            firstPage: 0,
            pageSize: 15 //number of records to show by page
        },

        queryParams: {
            totalPages: null,
            totalRecords: null,
            pageSize: "limit",
            currentPage: null,
            offset: function () { return this.state.currentPage * this.state.pageSize; }
        },

        /**
        * Constructor Method
        */
        initialize : function(){
        },

        /**
        * parse state of the paginator collection
        */
        parseState: function (resp, queryParams, state, options) {
            return {totalRecords: resp.total_entries};
        },

        /**
        * Return all the posts
        * @param Object resp, response of the server
        */
        parseRecords: function (resp) {
            return resp.items;
        }
   });

})(this, this.document);

/**
* Class ProgramList extend of Backbone Collection
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.ProgramList = Backbone.PageableCollection.extend({
        mode: 'server',
        url: function() {
            return window.Misc.urlFull( Route.route('convocatoria.index') );
        },
        model: app.ProgramModel,
        state: {
            firstPage: 0,
            pageSize: 15 //number of records to show by page
        },

        queryParams: {
            totalPages: null,
            totalRecords: null,
            pageSize: "limit",
            currentPage: null,
            offset: function () { return this.state.currentPage * this.state.pageSize; }
        },

        /**
        * Constructor Method
        */
        initialize : function(){
        },

        /**
        * order by
        */
        // comparator: function(){
        // },

        /**
        * parse state of the paginator collection
        */
        parseState: function (resp, queryParams, state, options) {
            return {totalRecords: resp.total_entries};
        },

        /**
        * Return all the posts
        * @param Object resp, response of the server
        */
        parseRecords: function (resp) {
            return resp.items;
        }
   });

})(this, this.document);

/**
* Class ProjectsList extend of Backbone Collection
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.ProjectsList = Backbone.PageableCollection.extend({
        mode: 'server',
        url: function() {
            return window.Misc.urlFull( Route.route('entidad.index') );
        },
        model: app.ProjectStageModel,
        state: {
            firstPage: 0,
            pageSize: 15 //number of records to show by page
        },

        queryParams: {
            totalPages: null,
            totalRecords: null,
            pageSize: "limit",
            currentPage: null,
            offset: function () { return this.state.currentPage * this.state.pageSize; }
        },

        /**
        * Constructor Method
        */
        initialize : function(){
        },

        /**
        * parse state of the paginator collection
        */
        parseState: function (resp, queryParams, state, options) {
            return {totalRecords: resp.total_entries};
        },

        /**
        * Return all the posts
        * @param Object resp, response of the server
        */
        parseRecords: function (resp) {
            return resp.items;
        }
   });

})(this, this.document);

/**
* Class ProjectStagesList extend of Backbone Collection
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.ProjectStagesList = Backbone.PageableCollection.extend({
        mode: 'server',
        url: function() {
            return window.Misc.urlFull( Route.route('entidad.etapa.index') );
        },
        model: app.ProjectStageModel,
        state: {
            firstPage: 0,
            pageSize: 15 //number of records to show by page
        },

        queryParams: {
            totalPages: null,
            totalRecords: null,
            pageSize: "limit",
            currentPage: null,
            offset: function () { return this.state.currentPage * this.state.pageSize; }
        },

        /**
        * Constructor Method
        */
        initialize : function(){
        },

        /**
        * parse state of the paginator collection
        */
        parseState: function (resp, queryParams, state, options) {
            return {totalRecords: resp.total_entries};
        },

        /**
        * Return all the posts
        * @param Object resp, response of the server
        */
        parseRecords: function (resp) {
            return resp.items;
        }
   });

})(this, this.document);

/**
* Class PurchasesList extends of Backbone Collection
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.PurchasesList = Backbone.Collection.extend({

        url: function () {
            return window.Misc.urlFull( Route.route('marketplace.compra.index') );
        },
        model: app.PurchaseModel,

        /**
        * Constructor Method
        */
        initialize : function() {
            //
        }
   });

})(this, this.document);

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.ResultEvaluationList = Backbone.Collection.extend({

        url: function () {
            return window.Misc.urlFull( Route.route('resultadoevaluacion.index') );
        },
        model: app.ResultEvaluationModel,

        /**
        * Constructor Method
        */
        initialize : function(){
        }
   });

})(this, this.document);

/**
* Class RolesUserList extends of Backbone Collection
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.RolesUserList = Backbone.Collection.extend({

        url: function () {
            return window.Misc.urlFull( Route.route('usuario.rol.index') );
        },
        model: app.RoleUserModel,

        /**
        * Constructor Method
        */
        initialize : function() {
            //
        }
   });

})(this, this.document);

/**
* Class UsersChannelList extends of Backbone Collection
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.UsersChannelList = Backbone.PageableCollection.extend({
        mode: 'server',
        url: function () {
            return window.Misc.urlFull( Route.route('comunidad.canal.usuario.index') );
        },
        model: app.UserChannelModel,
        state: {
            firstPage: 0,
            pageSize: 15 //number of records to show by page
        },

        queryParams: {
            totalPages: null,
            totalRecords: null,
            pageSize: "limit",
            currentPage: null,
            offset: function () { return this.state.currentPage * this.state.pageSize; }
        },

        /**
        * Constructor Method
        */
        initialize : function(){
        },

        /**
        * parse state of the paginator collection
        */
        parseState: function (resp, queryParams, state, options) {
            return {totalRecords: resp.total_entries};
        },

        /**
        * Return all the posts
        * @param Object resp, response of the server
        */
        parseRecords: function (resp) {
            return resp.items;
        }
   });

})(this, this.document);

/**
* Class UsersNotificationlList extends of Backbone Collection
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.UsersNotificationList = Backbone.PageableCollection.extend({
        mode: 'server',
        url: function () {
            return window.Misc.urlFull( Route.route('notificacion.usuario.index') );
        },
        model: app.UserNotificationModel,
        state: {
            firstPage: 0,
            pageSize: 15 //number of records to show by page
        },

        queryParams: {
            totalPages: null,
            totalRecords: null,
            pageSize: "limit",
            currentPage: null,
            offset: function () { return this.state.currentPage * this.state.pageSize; }
        },

        /**
        * Constructor Method
        */
        initialize : function(){
        },

        /**
        * parse state of the paginator collection
        */
        parseState: function (resp, queryParams, state, options) {
            return {totalRecords: resp.total_entries};
        },

        /**
        * Return all the posts
        * @param Object resp, response of the server
        */
        parseRecords: function (resp) {
            return resp.items;
        }
   });

})(this, this.document);

/**
* Class UsersProgramList extend of Backbone Collection
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.UsersProgramList = Backbone.PageableCollection.extend({

        url: function() {
            return window.Misc.urlFull( Route.route('convocatoria.registro.usuario.index') );
        },
        model: app.UsuarioProgramModel,
        state: {
            firstPage: 0,
            pageSize: 15 //number of records to show by page
        },

        queryParams: {
            totalPages: null,
            totalRecords: null,
            pageSize: "limit",
            currentPage: null,
            offset: function () { return this.state.currentPage * this.state.pageSize; }
        },

        /**
        * Constructor Method
        */
        initialize : function(){
        },

        /**
        * parse state of the paginator collection
        */
        parseState: function (resp, queryParams, state, options) {
            return {totalRecords: resp.total_entries};
        },

        /**
        * Return all the posts
        * @param Object resp, response of the server
        */
        parseRecords: function (resp) {
            return resp.items;
        }
   });

})(this, this.document);

/**
* Class UsersRoleList extends of Backbone Collection
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.UsersRoleList = Backbone.PageableCollection.extend({
        mode: 'server',
        url: function () {
            return window.Misc.urlFull( Route.route('rol.usuario.index') );
        },
        model: app.UserRoleModel,
        state: {
            firstPage: 0,
            pageSize: 15 //number of records to show by page
        },

        queryParams: {
            totalPages: null,
            totalRecords: null,
            pageSize: "limit",
            currentPage: null,
            offset: function () { return this.state.currentPage * this.state.pageSize; }
        },

        /**
        * Constructor Method
        */
        initialize : function(){
        },

        /**
        * parse state of the paginator collection
        */
        parseState: function (resp, queryParams, state, options) {
            return {totalRecords: resp.total_entries};
        },

        /**
        * Return all the posts
        * @param Object resp, response of the server
        */
        parseRecords: function (resp) {
            return resp.items;
        }
   });

})(this, this.document);

/**
* Class ActionWindow extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.ActionWindow = Backbone.View.extend({

        el: '#modal-form',
        events: {
            'submit #form-modal-all': 'onSubmit',
            'click .cancel-action': 'onModalDestroy',
		},
        parameters: {
            data: {},
            template: {},
            dataFilter: {},
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {

            // extends attributtes
            if( opts !== undefined && _.isObject(opts.parameters) ){
                this.parameters = _.extend({}, this.parameters, opts.parameters );
            }

            // Init attributes
            this.$formModal = this.$('#form-modal-all');

            // Init Attributes
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };

            this.listenTo( this.model, 'request', this.loadSpinner );
        },

        /*
        * Render View Element
        */
        render: function() {
            this.$el.find('.modal-title').text( this.parameters.data['title'] );
            this.$el.find('.content-modal').html( this.parameters.template );

            this.$el.modal("show");

            return this;
        },

        /**
        * fires libraries js
        */
        ready: function () {
            // reload plugins
            if( typeof(window.initComponent.autosizeTrigger) == 'function'){
                window.initComponent.autosizeTrigger();
            }
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
            window.Misc.setSpinner( this.$formModal );
        },

        /*
        * Submit data
        */
        onSubmit: function (e) {
            e.preventDefault();

            var _this = this,
                data = window.Misc.formToJson( this.$formModal );
                _.extend(data, this.parameters.dataFilter);

            this.model.save(data, {wait: true,
                success: function (model, resp) {
                    // complete proccess
                    window.Misc.removeSpinner({
                        'wrap': _this.$formModal,
                        'direct': false
                    });

                    _this.$el.modal().off();
                    _this.$el.modal('hide');

                    // response success or error
                    var type = resp.success ? 'success' : 'alert',
                        text = resp.success ?
                            (resp.message !== undefined ? resp.message : '...')
                            : resp.errors;

                    if( _.isObject( resp.errors ) ){

                        var listError = '<ul>';

                        $.each(resp.errors, function(field, item) {
                             listError += '<li>'+ item[0] +'</li>';
                        });
                        listError += '</ul>';

                        text = listError;
                    }

                    var config = {
                        'text': text,
                        'type': type
                    }
                    confCrop =  $.extend({}, _this.configAlert, config);

                    //complete proccess
                    if( resp.success !== undefined ){
                        if( resp.success ){
                            window.Misc.showAlertBox( confCrop );

                            // Reload dataTable
                            if(!_.isUndefined(_this.parameters.data.table)){
                                _this.parameters.data.table.ajax.reload( null, false );
                            }
                        }else{
                            window.Misc.showAlertBox( confCrop );
                        }
                    }
                }
            });
        },

        onModalDestroy: function (e){
            this.$el.modal().off();
        }
   });

})(jQuery, this, this.document);

/**
* Class ActivityLogView extend of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

	app.ActivityLogView = Backbone.View.extend({
        el: '#activities-log',
        events: {
            //
        },
		attributes: {
			'data-srcparams': ''
		},
		parameters: {
            'subject': '',
            'subject_type': '',
            'causer': '',
            'type': 'basic'
		},

		/**
		* Constructor Method
		*/
		initialize : function(opts){
			_.bindAll(this, 'viewMore', 'viewLess');

			// Extend attributes
			if( opts.parameters !== undefined && _.isObject(opts.parameters) ){
				_.extend( this.parameters, opts.parameters );
			}else{
				_.extend( this.parameters, this.attributes );
			}

            this.$btnViewMore = $('.content-btn-view-more');
            this.$btnViewMore.on('click', '.activity-view-more', this.viewMore);
            this.$btnViewMore.on('click', '.activity-view-less', this.viewLess);
		},

		/*
		* Render View Element
		*/
		render: function(){
            this.onShowActivitiesLog();
		},

        // Load activities log
        viewMore: function (e) {
            e.preventDefault();
            e.stopPropagation();

            $(e.currentTarget).text('Ocultar historial de actividad')
                .removeClass('activity-view-more')
                .addClass('activity-view-less');

            this.onShowActivitiesLog();
        },

        // Remove activities log
        viewLess: function (e) {
            e.preventDefault();

            $(e.currentTarget).text('Mostrar historial de actividad')
                .removeClass('activity-view-less')
                .addClass('activity-view-more');

            $('#activities-log').html('');
        },

        // Show activities log
        onShowActivitiesLog: function () {

            // to render view activities log
            this.viewActivitiesLog = new app.ActivitiesLogListView({
                parameters: {
                    'subject': this.parameters['subject'],
                    'subject_type': this.parameters['subject_type'],
                    'causer': this.parameters['causer'],
                    'type': this.parameters['type'],
                }
            });

            this.$el.html( this.viewActivitiesLog.render().el );
            this.$el.append( this.viewActivitiesLog.$wrapViewMore );
        }
   });

})(jQuery, this, this.document);

/**
* Class ChannelContentView  of Backbone
* @author TuProyecto || @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.ChannelContentView = Backbone.View.extend({
        template: _.template( ($('#multiselect-channel-content-tpl').html() || '') ),
		events: {
            //
		},
        parameters:{
            dataFilter:{}
        },

        /**
        * Constructor Method
        */
		initialize: function(opts) {

            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) )
                this.parameters = $.extend({}, this.parameters, opts.parameters);

            //Init Attribute
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };

            //Init attributes
            this.collection = new app.ChannelsContentList();

            var data = {
                tipo_contenido: this.parameters.tipo_contenido,
                id_contenido: this.parameters.id_contenido
            }

            this.collection.fetch({data: data ,reset: true});

            // Events Listener
            this.listenTo( this.collection, 'reset', this.render );
			this.listenTo( this.collection, 'request', this.loadSpinner);
			this.listenTo( this.collection, 'sync', this.responseServer);
		},

        render: function () {
            var attributes = {};
            attributes.channels = this.collection.toJSON();
            attributes.id_contenido = this.parameters.id_contenido;
            attributes.tipo_contenido = this.parameters.tipo_contenido;

            this.$el.html( this.template(attributes) );
            this.ready();
        },

        /**
        * fires libraries js
        */
        ready: function () {
            // to fire plugins
            if(typeof window.initComponent.multiselectTrigger == 'function' ){
                window.initComponent.multiselectTrigger();
            }
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
            window.Misc.setSpinner( this.$el );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {

            window.Misc.removeSpinner({
                wrap: this.$el,
                direct: false
            });

            // response success or error
            var type = resp.success ? 'success' : 'alert',
                text = resp.success ?
                        (resp.message !== undefined ? resp.message : '...')
                            : resp.errors;

            if( _.isObject( resp.errors ) ) {

                var listError = '<ul>';

                $.each(resp.errors, function(field, item) {
                     listError += '<li>'+ item[0] +'</li>';
                });
                listError += '</ul>';

                text = listError;
            }

            var conf = {
                'text': text,
                'type': type
            };
            _.extend(this.configAlert, conf);

            //complete proccess
            if( resp.success !== undefined ) {
                if( resp.success ){
                    window.Misc.showAlertBox(this.configAlert);
                }else {
                    window.Misc.showAlertBox(this.configAlert);
                    return false;
                }
            }
        },
    });


})(jQuery, this, this.document);

/**
* Class ConfirmWindow extends of Backbone View
* @author TuProyecto || Desarrollador : @krobing
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.ConfirmWindow = Backbone.View.extend({

        el: '#modal-base-confirm-tp',
        parameters: {
            template: _.template( ($('#project-confirm-remove-tpl').html() || '') ),
            titleConfirm: '',
            onConfirm: null,
            callBack: null,
            dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {
            // extends attributtes
            if( opts !== undefined && _.isObject(opts.parameters) )
                this.parameters = _.extend({}, this.parameters, opts.parameters );

            // Init Attributes
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };
        },

        /*
        * Render View Element
        */
        render: function() {
            this.setElement(this.el);

            var attributes = {}, body_message = this.parameters.bodyMessage;

            // extend attributes confirm window
            if( this.modal instanceof Backbone.Model ) _.extend(attributes, this.modal.toJSON(), this.parameters.dataFilter);

            // delegate events
			this.stopListening();
			this.undelegateEvents();
			this.$el.off('click');
			this.delegateEvents({
				'click .confirm-action': 'onConfirm'
			});

            

            // Change modal title and content
            this.$el.find('.content-modal').html( this.model instanceof Backbone.Model && typeof this.parameters.template == 'function' ?
                this.parameters.template(body_message ? { message: body_message } : this.model.toJSON())
                : ( typeof this.parameters.template == 'function' ? this.parameters.template({}) : this.parameters.template) );
            this.$el.find('.inner-title-modal').html( this.parameters['titleConfirm'] );
            this.$el.modal("show");


            return this;
        },

        /**
        * Project Close Confirm
        */
        onConfirm: function (e) {

            e.preventDefault();
            var _this = this,
                type = this.parameters.type;

            this.$el.modal('hide');

            if( typeof this.parameters.onConfirm == 'function' ) {
                this.parameters.onConfirm.call(this, this.parameters.dataFilter );
            }else {
                if (type === 'delete') {
                    this.model.destroy({
                        processData: true,
                        wait: true,
                        data: _.extend({ '_token': $('meta[name="csrf-token"]').attr('content')}, this.parameters.dataFilter),
                        success: function(model, resp) {
                            resp || (resp = {});

                            // response success or error
                            var type = resp.success ? 'success' : 'alert',
                                text = resp.success ?
                                    (resp.message !== undefined ? resp.message : '...')
                                    : resp.errors;

                            if( _.isObject( resp.errors ) ) {

                                var listError = '<ul>';

                                $.each(resp.errors, function(field, item) {
                                    listError += '<li>'+ item[0] +'</li>';
                                });
                                listError += '</ul>';

                                text = listError;
                            }

                            var config = {
                                'text': text,
                                'type': type
                            };
                            _.extend( _this.configAlert, config );

                            if( resp.success ){
                                if( typeof _this.parameters.callBack == 'function' ) _this.parameters.callBack.call(_this, true, resp, _this.parameters.dataFilter);
                            }else{
                                window.Misc.showAlertBox( _this.configAlert );
                                if( typeof _this.parameters.callBack == 'function' ) _this.parameters.callBack.call(_this, false, resp, _this.parameters.dataFilter);
                            }
                        }
                    });
                } else {
                    var attributes = this.model.toJSON();
                    
                    this.model.save( { action: body_message }, { wait: true, success: function(model, resp) {
                            resp || (resp = {});

                            // response success or error
                            var type = resp.success ? 'success' : 'alert',
                                text = resp.success ?
                                    (resp.message !== undefined ? resp.message : '...')
                                    : resp.errors;

                            if( _.isObject( resp.errors ) ) {

                                var listError = '<ul>';

                                $.each(resp.errors, function(field, item) {
                                    listError += '<li>'+ item[0] +'</li>';
                                });
                                listError += '</ul>';

                                text = listError;
                            }

                            var config = {
                                'text': text,
                                'type': type
                            };
                            _.extend( _this.configAlert, config );

                            if( resp.success ){
                                if( typeof _this.parameters.callBack == 'function' ) _this.parameters.callBack.call(_this, true, resp, _this.parameters.dataFilter);
                            }else{
                                window.Misc.showAlertBox( _this.configAlert );
                                if( typeof _this.parameters.callBack == 'function' ) _this.parameters.callBack.call(_this, false, resp, _this.parameters.dataFilter);
                            }
                        } 
                    });
                }
            }
        }
   });

})(jQuery, this, this.document);

/**
* Class CourseContentWindow extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.CourseContentWindow = Backbone.View.extend({

        el: '#modal-form',
        events: {
            'submit #form-modal-all': 'onSubmit',
            'click .cancel-action': 'onModalDestroy',
            'change .data-option': 'onChangeTypeCourseContent',
            'change .type-attachment': 'onChangeTypeAttachment'
		},
        parameters: {
            template: _.template( ($('#form-modal-tpl').html() || '') ),
            dataFilter: { },
            data: { },
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {
            _.bindAll(this, 'render', 'onReadyFile', 'onCompleteLoadFile');

            // extends attributtes
            if( opts !== undefined && _.isObject(opts.parameters) )
                this.parameters = _.extend({}, this.parameters, opts.parameters );


            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });

            // Init attributes
            this.$formModal = this.$('#form-modal-all');

            // Init Attributes
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };
        },

        /*
        * Render View Element
        */
        render: function() {
            this.setElement(this.el);

            var attributes = {};

            // extend attributes confirm window
            if( this.model instanceof Backbone.Model ) _.extend(attributes, this.model);

            // Change modal text and content
            this.$el.find('.content-modal').html(this.parameters.template(this.model.toJSON()));

            if( !_.isUndefined(this.model.id) ){
                this.optionTypeCourseContent( this.model.get('tipo_contenido_curso') );
                this.optionTypeAttachment( this.model.get('codigo_tipo_adjunto') );
            }

            this.$el.modal("show");

            return this;
        },

        /**
        * fires libraries js
        */
        ready: function () {
            // reload plugins
            if( typeof(window.initComponent.autosizeTrigger) == 'function')
                window.initComponent.autosizeTrigger();

            if( typeof window.initComponent.select2Trigger == 'function' ){
                window.initComponent.select2Trigger();
            }
            
            if( typeof window.initComponent.icheckTrigger == 'function' ){
                window.initComponent.icheckTrigger();
            }

            if(typeof window.initComponent.multiselectTrigger == 'function' ){
                window.initComponent.multiselectTrigger();
            }
        },

        /*
        * Value selected data option
        */
        optionTypeCourseContent: function (param) {

            var dataOption = this.$el.find('#course-content-type');

            if(param == window._tp.getTypeCourseContent['attachment']){
                var templateAttachment = _.template( ($('#attachment-type-tpl').html() || '') );
                dataOption.html( templateAttachment(this.model.toJSON()) );
            }

            if(param == window._tp.getTypeCourseContent['evaluation']){
                var templateEvaluation = _.template( ($('#evaluation-tpl').html() || '') );
                dataOption.html( templateEvaluation(this.model.toJSON()) );
            }

            if(param == window._tp.getTypeCourseContent['homework']){
                var templateHomework = _.template( ($('#homework-tpl').html() || '') );
                dataOption.html( templateAttachmentFile(this.model.toJSON()) );
            }

            if( !_.isUndefined(this.model.id) ){
                this.$el.find('#tipo_contenido_curso').attr("disabled", true);
                this.optionTypeAttachment( this.model.get('codigo_tipo_adjunto') );
                this.$el.find('input[name=descripcion_contenido_curso]').val( this.model.get('descripcion_contenido_curso') );
            }
        },

        /*
        * Value selected data option event
        */
        onChangeTypeCourseContent: function (e) {
            e.preventDefault();
            var optionChange = $(e.target).find('option:selected').val();
            this.optionTypeCourseContent(optionChange);
        },

        /*
        * Value selected attachment type
        */
        optionTypeAttachment: function (param) {
            var attachmentType = this.$el.find('#attachment-type');
      
            if(param == window._tp.getTypeAttachment['youtube'] || param == window._tp.getTypeAttachment['vimeo']){
                var templateAttachmentVideo = _.template( ($('#attachment-type-video-tpl').html() || '') );
                attachmentType.html( templateAttachmentVideo(this.model.toJSON()) );
            }

            if(param == window._tp.getTypeAttachment['link'] || param == window._tp.getTypeAttachment['html']){
                var templateAttachmentVideo = _.template( ($('#attachment-type-article-tpl').html() || '') );
                attachmentType.html( templateAttachmentVideo(this.model.toJSON()) );
            }

            if(param == window._tp.getTypeAttachment['survey']){
                var templateAttachmentVideo = _.template( ($('#attachment-type-survey-tpl').html() || '') );
                attachmentType.html( templateAttachmentVideo(this.model.toJSON()) );
                this.ready();
            }

            if(param == window._tp.getTypeAttachment['pdf']){
                var templateAttachmentFile = _.template( ($('#attachment-type-file-tpl').html() || '') );
                attachmentType.html( templateAttachmentFile(this.model.toJSON()) );
                this.$uploaderFile = this.$('#attachment-course-themes');

                // render uploader plugin
                this.renderUploaderFile();
            }
        },

        /*
        * Value selected attachment type event
        */
        onChangeTypeAttachment: function (e) {
            e.preventDefault();

            var optionChange = $(e.target).find('option:selected').val();
            this.optionTypeAttachment(optionChange);
        },


        // ==============================================
		//           start attachment uploader
		// ==============================================
		/**
		* render files uploader
		*/
		renderUploaderFile: function () {
			var _this = this;

			this.$uploaderFile.fineUploader({
				debug: false,
				template: 'qq-attachments-template',
				request: {
					inputName: 'file',
					endpoint: window.Misc.urlFull(Route.route('file.course')),
					customHeaders: {
						'X-CSRF-TOKEN': $('meta[name="csrf-token"]').attr('content'),
						'X-XSRF-TOKEN': window.Misc.getCsrf().getCookie('XSRF-TOKEN')
					},
					params: {
						'_token': $('meta[name="csrf-token"]').attr('content'),
                        'codigo_curso':this.parameters.data.codigo_curso,
                        'codigo_tema': this.parameters.data.codigo_tema_curso,
                        'parameters':  this.parameters
                    }
				},
				thumbnails: {
					placeholders: {
						waitingPath: window.Misc.urlFull('img/waiting-generic.png'),
						notAvailablePath: window.Misc.urlFull('img/not_available-generic.png')
					}
				},
				autoUpload: true,
				multiple: false,
				validation: {
					allowedExtensions: window._tp.inDocs,
					itemLimit: 0,
					stopOnFirstInvalidFile: false,
					sizeLimit: (8 * 1024) * 1024 // 8 MB = (8 * 1024) * 1024 bytes
				},
				// Events handlers
				callbacks: {
					onSubmitted: _this.onReadyFile,
					onComplete: this.onCompleteLoadFile,
                    onStatusChange: function (id, oldStatus, newStatus) {

                        if(newStatus == qq.status['UPLOAD_SUCCESSFUL']) {

                            window.setTimeout(function () {
                                var $itemFile = _this.$uploaderFile.fineUploader('getItemByFileId', id);
                            }, 500);
                        }
                    }
				},
				dragAndDrop: {
					extraDropzones: []
				},
                text: {
                    fileInputTitle: 'Carga un archivo',
                    failUpload: 'La carga falló',
                    paused: 'Pausado',
                    waitingForResponse: 'Procesando...'
                },
                messages: window._tp.messages,
				showMessage: function (message) {
                    return window.Misc.alertDialog({
                        text: message
                    });
				},
				showConfirm: function (message) {
					var promise = new qq.Promise();

                    window.Misc.confirmDialog({
                        text: message,
                        onConfirm: function (notice, result) {
                            return promise.success(result);
                        },
                        onCancel: function () {
                            return promise.failure();
                        }
                    });
					return promise;
				},
				showPrompt: function (message, defaultValue) {
					var promise = new qq.Promise();

                    window.Misc.promptDialog({
                        text: message,
                        prompt_default: defaultValue,
                        onConfirm: function (notice, val) {
                            return promise.success(val);
                        },
                        onCancel: function () {
                            return promise.failure('');
                        }
                    });
					return promise;
				}
			});
		},

        /**
        * when the file is put over loader
        * @param Number id
        * @param String name
        */
        onReadyFile: function (id, name) {
        	this.ready();
        },

        /**
		* complete upload of file
		* @param Number id
		* @param Strinf name
		* @param Object resp
		*/
		onCompleteLoadFile: function (id, name, resp) {
            $('#direccion_adjunto').val(resp.file_path);
            this.$('[name="direccion_adjunto"]').val(resp.file_path);
		},

        /**
		* when item was loaded
        * @param $itemFile Element
        * @param fileObj Object
		*/
		itemWasLoaded: function ($itemFile, fileObj) {

			$itemFile.find('.preview-link').attr('href', fileObj.direccion_adjunto);
		},

        /*
        * Submit data
        */
        onSubmit: function (e) {
            e.preventDefault();

            var _this = this,
                data = window.Misc.formToJson( this.$formModal );
                 _.extend(data, this.parameters.data);
            this.model.save(data, {wait: true,
                success: function (model, resp) {
                    // complete proccess
                    window.Misc.removeSpinner({
                        'wrap': _this.$el,
                        'direct': false
                    });

                    _this.$el.modal().off();
                    _this.$el.modal('hide');

                    // response success or error
                    var type = resp.success ? 'success' : 'alert',
                        text = resp.success ?
                            (resp.message !== undefined ? resp.message : '...')
                            : resp.errors;

                    if( _.isObject( resp.errors ) ){

                        var listError = '<ul>';

                        $.each(resp.errors, function(field, item) {
                             listError += '<li>'+ item[0] +'</li>';
                        });
                        listError += '</ul>';

                        text = listError;
                    }

                    var config = {
                        'text': text,
                        'type': type
                    }
                    confCrop =  $.extend({}, _this.configAlert, config);

                    //complete proccess
                    if( resp.success !== undefined ){
                        if( resp.success ){
                            window.Misc.showAlertBox( confCrop );

                        }else{
                            window.Misc.showAlertBox( confCrop );
                        }
                    }
                }
            });
        },

        onModalDestroy: function (e){
            this.$el.modal().off();
        }
   });

})(jQuery, this, this.document);

/**
* Class CourseContentWindow extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.CourseThemeWindow = Backbone.View.extend({

        el: '#modal-form',
        template: _.template( ($('#theme-modal-tpl').html() || '') ),
        events: {
            'submit #form-modal-all': 'onSubmit',
            'click .cancel-action': 'onModalDestroy',
		},
        parameters: {
            title: '',
            template: _.template( ($('#theme-modal-tpl').html() || '') ),
            dataFilter: { },
            data: { },
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {
            _.bindAll(this, 'render');

            // extends attributtes
            if( opts !== undefined && _.isObject(opts.parameters) )
                this.parameters = _.extend({}, this.parameters, opts.parameters );


            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });

            // Init attributes
            this.$formModal = this.$('#form-modal-all');

            // Init Attributes
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };
        },

        /*
        * Render View Element
        */
        render: function() {
            this.setElement(this.el);

            var attributes = {};

            // extend attributes confirm window
            if( this.model instanceof Backbone.Model ) _.extend(attributes, this.model);

            // Change modal text and content
            this.$el.find('.content-modal').html(this.template(this.model.toJSON()));
              // render editor
              ReactDOM.render(React.createElement(SimpleEditor, {
                content: this.model,
                formCreate: this.$formModal,
                nameField: "nombre_tema_curso",
                minHeight: 50,
                value: this.model.get('nombre_tema_curso'),
                column: "col-md-12",
                previewHide: true,
                required: true
            }, null), document.getElementById('name-course-theme'));

            // render editor
            ReactDOM.render(React.createElement(SimpleEditor, {
                content: this.model,
                formCreate: this.$formModal,
                nameField: "objetivo_tema_curso",
                value: this.model.get('objetivo_tema_curso'),
                column: "col-md-12",
                previewHide: true
            }, null), document.getElementById('description-course-theme'));

            this.$el.modal("show");

            return this;
        },

        /**
        * fires libraries js
        */
        ready: function () {
            // reload plugins
            if( typeof(window.initComponent.autosizeTrigger) == 'function')
                window.initComponent.autosizeTrigger();

        },

 

        /*
        * Submit data
        */
        onSubmit: function (e) {
            e.preventDefault();

            var _this = this,
                data = window.Misc.formToJson( this.$formModal );
                 _.extend(data, this.parameters.data);
            this.model.save(data, {wait: true,
                success: function (model, resp) {
                    // complete proccess
                    window.Misc.removeSpinner({
                        'wrap': _this.$el,
                        'direct': false
                    });

                    _this.$el.modal().off();
                    _this.$el.modal('hide');

                    // response success or error
                    var type = resp.success ? 'success' : 'alert',
                        text = resp.success ?
                            (resp.message !== undefined ? resp.message : '...')
                            : resp.errors;

                    if( _.isObject( resp.errors ) ){

                        var listError = '<ul>';

                        $.each(resp.errors, function(field, item) {
                             listError += '<li>'+ item[0] +'</li>';
                        });
                        listError += '</ul>';

                        text = listError;
                    }

                    var config = {
                        'text': text,
                        'type': type
                    }
                    confCrop =  $.extend({}, _this.configAlert, config);

                    //complete proccess
                    if( resp.success !== undefined ){
                        if( resp.success ){
                            window.Misc.showAlertBox( confCrop );

                        }else{
                            window.Misc.showAlertBox( confCrop );
                        }
                    }
                }
            });
        },

        onModalDestroy: function (e){
            this.$el.modal().off();
        }
   });

})(jQuery, this, this.document);

/**
* Class ComponentCreateUserView  of Backbone
* @author TuProyecto || @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.ComponentCreateUserView = Backbone.View.extend({

        templateCreateUser: _.template( ($('#create-user-tpl').html() || '') ),
        templateIdentifications: _.template( ($('#identification-user-tpl').html() || '') ),
		events: {
            'submit #form-user': 'onStore',
            'keypress #identificacion_usuario': 'onMaxlengthField',
            'change #tipo_identificacion_usuario': 'onChangeTypeID'
		},
        parameters: {
            view: false
        },

        /**
        * Constructor Method
        */
		initialize: function(opts) {
            // extends parameters
            if( opts !== undefined && _.isObject(opts.parameters) ){
                _.extend(this.parameters, opts.parameters);
            }

            //Init Attribute
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };

            this.listenTo( this.model, 'request', this.loadSpinner);
            this.listenTo( this.model, 'sync', this.responseServer);
        },

        /*
        * Render View Element
        */
        render: function() {
            this.$el.html( this.templateCreateUser );

            // init filed document
            this.validateInputIdentity();
            this.ready();
        },

        /**
        * fires libraries js
        */
        ready: function () {
            // reload plugins
            if( typeof window.initComponent.select2Trigger == 'function' ){
                window.initComponent.select2Trigger();
            }

            if( typeof window.initComponent.datepickerTrigger == 'function' ){
                window.initComponent.datepickerTrigger();
            }
        },

        /**
		* Load spinner on the request
		*/
		loadSpinner: function ( target, xhr, opts ) {
            if(this.parameters.view){
                window.Misc.setSpinner( this.$el );
            }
		},

        /**
		* response of the server
		*/
		responseServer: function ( target, resp, opts ) {
            if(this.parameters.view){
                window.Misc.removeSpinner({
                    'wrap': this.$el,
                    'direct': false
                });

                // response success or error
                var text = resp.success ? resp.message : resp.errors,
                    type = resp.success ? 'success' : 'alert';

                if( _.isObject( resp.errors ) ){

                    var listError = '<ul>';

                    $.each(resp.errors, function(field, item) {
                        listError += '<li>'+ item[0] +'</li>';
                    });
                    listError += '</ul>';

                    text = listError;
                }

                var config = {
                    'text': text,
                    'type': type
                };
                _.extend( this.configAlert, config );
                window.Misc.showAlertBox( this.configAlert );
            }
		},

        /**
        * Change type ID
        */
       onChangeTypeID: function (e) {
            e.preventDefault();
            var typeIdentity = $(e.currentTarget).val();

            this.validateInputIdentity( typeIdentity );
        },

        validateInputIdentity: function (data) {

            var attributes = {},
                limit = '';

            this.typeIdentityData = data;

            if( data == window._tp.getTypeID['cc'] || data == window._tp.getTypeID['nit'] || data == window._tp.getTypeID['ti'] ){
                if( data == window._tp.getTypeID['nit'] ){
                    attributes.limit = '9';
                }else{
                    attributes.limit = '10';
                }
            }

            this.$('#identification-user').html( this.templateIdentifications( attributes ) );
        },

        onMaxlengthField: function (e) {
            var maxlength = $(e.target).val();

            if( this.typeIdentityData == window._tp.getTypeID['ce'] || this.typeIdentityData == window._tp.getTypeID['p'] || this.typeIdentityData == window._tp.getTypeID['rc'] || this.typeIdentityData == window._tp.getTypeID['nui'] || this.typeIdentityData == window._tp.getTypeID['rut'] ){
                this.$('#identificacion_usuario').attr('maxlength', maxlength);
            }
        },

        onStore: function (e) {
            e.preventDefault();
            var data = window.Misc.formToJson( e.target );
            this.model.save( data, {wait: true} );
        }
    });


})(jQuery, this, this.document);

/**
* Class DeliverablesWindow extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.DeliverablesWindow = Backbone.View.extend({

        el: '#modal-form',
        events: {
            'submit #form-modal-all': 'onSubmit',
            'click .cancel-action': 'onModalDestroy',
		},
        parameters: {
            template: _.template( ($('#comment-refused-deliverables-tpl').html() || '') ),
            templateApprove: _.template( ($('#comment-approve-deliverables-tpl').html() || '') ),
            dataFilter: { },
            data: { },
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {

            // extends attributtes
            if( opts !== undefined && _.isObject(opts.parameters) )
                this.parameters = _.extend({}, this.parameters, opts.parameters );

            // Init attributes
            this.$formModal = this.$('#form-modal-all');

            // Init Attributes
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };


            this.listenTo( this.model, 'request', this.loadSpinner );
        },

        /*
        * Render View Element
        */
        render: function() {
            var attributes = {},
                title = 'Aceptación de entregables',
                paramsTemplate = this.parameters.templateApprove(this.model.toJSON());

            // extend attributes confirm window
            if( this.model instanceof Backbone.Model ) _.extend(attributes, this.model);

            // Change modal text and content
            if(this.parameters.data['refused_deliverables']){
                title = 'Devolución de entregables';
                paramsTemplate = this.parameters.template(this.model.toJSON());
            }

            this.$el.find('.modal-title').text( title );
            this.$el.find('.content-modal').html( paramsTemplate );

            this.$el.modal("show");

            return this;
        },

        /**
        * fires libraries js
        */
        ready: function () {
            // reload plugins
            if( typeof(window.initComponent.autosizeTrigger) == 'function')
                window.initComponent.autosizeTrigger();
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
            window.Misc.setSpinner( this.$formModal );
        },

        /*
        * Submit data
        */
        onSubmit: function (e) {
            e.preventDefault();

            var _this = this,
                data = window.Misc.formToJson( this.$formModal );
                 _.extend(data, this.parameters.data);

            this.model.save(data, {wait: true,
                success: function (model, resp) {
                    // complete proccess
                    window.Misc.removeSpinner({
                        'wrap': _this.$formModal,
                        'direct': false
                    });

                    _this.$el.modal().off();
                    _this.$el.modal('hide');

                    // response success or error
                    var type = resp.success ? 'success' : 'alert',
                        text = resp.success ?
                            (resp.message !== undefined ? resp.message : '...')
                            : resp.errors;

                    if( _.isObject( resp.errors ) ){

                        var listError = '<ul>';

                        $.each(resp.errors, function(field, item) {
                             listError += '<li>'+ item[0] +'</li>';
                        });
                        listError += '</ul>';

                        text = listError;
                    }

                    var config = {
                        'text': text,
                        'type': type
                    }
                    confCrop =  $.extend({}, _this.configAlert, config);

                    //complete proccess
                    if( resp.success !== undefined ){
                        if( resp.success ){
                            window.Misc.showAlertBox( confCrop );
                            location.reload();
                        }else{
                            window.Misc.showAlertBox( confCrop );
                        }
                    }
                }
            });
        },

        onModalDestroy: function (e){
            this.$el.modal().off();
        }
   });

})(jQuery, this, this.document);

/**
* Class EchartsView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.EchartsView = Backbone.View.extend({
        template: _.template( ($('#dashboard-list-tpl').html() || '') ),
        events: {
            //
        },
        parameters: {
            data: {}
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {

            if ( opts !== undefined && _.isObject(opts.parameters) ) {
                this.parameters = $.extend({},this.parameters, opts.parameters);
            };

        },

        /*
        * Render View Element
        */
        render: function() {
            var _this = this,
                attributes = this.parameters.data;

            this.$el.html( this.template( attributes ) );
            return this;
        },

        referenceChartsViews: function () {
            var valuesEchart = [],
                nameEchart = [],
                arrayValues = [];

            if(this.parameters.data['type'] == 'pie'){
                $.each(this.parameters.data['values'], function(key, value){
                    // valuesEchart
                    arrayValues = {
                        value: value,
                        name: key
                    };

                    nameEchart.push(key);
                    valuesEchart.push(arrayValues);
                });

                this.echartPie(nameEchart, valuesEchart);
            }

            if(this.parameters.data['type'] == 'bar'){
                $.each(this.parameters.data['values'], function(key, value){

                    nameEchart.push(key);
                    valuesEchart.push(value);
                });

                this.echartBar(nameEchart, valuesEchart);
            }
        },

        // Pie
        echartPie: function (nameEchart, valuesEchart) {
            // specify chart configuration item and data
            var option = {
                title : {
                    text: this.parameters.data['title'],
                    x:'center',
                    top: 40
                },
                tooltip : {
                    trigger: 'item',
                    formatter: "{a} <br/>{b} : {c} ({d}%)"
                },
                legend: {
                    bottom: 10,
                    left: 'center',
                    data: nameEchart
                },
                series : [
                    {
                        name: this.parameters.data['title'],
                        type: this.parameters.data['type'],
                        radius: ['30%', '50%'],
                        center: ['50%', '60%'],
                        label: {
                            normal: {
                                show: false,
                                position: 'left'
                            }
                        },
                        labelLine: {
                            normal: {
                                show: false
                            }
                        },
                        data: valuesEchart,
                        color: this.parameters.data['colors'],
                        itemStyle: {
                            emphasis: {
                                shadowBlur: 10,
                                shadowOffsetX: 0,
                                shadowColor: 'rgba(0, 0, 0, 0.5)'
                            }
                        }
                    }
                ]
            };

            this.renderEchart(option);
        },

        // Bar
        echartBar: function (nameEchart, valuesEchart) {
            var option = {
                title : {
                    text: this.parameters.data['title'],
                    x:'center'
                },
                color: this.parameters.data['colors'],
                tooltip : {
                    trigger: 'axis',
                    axisPointer : {
                        type : 'shadow'
                    }
                },
                grid: {
                    left: '3%',
                    right: '4%',
                    bottom: '3%',
                    containLabel: true
                },
                xAxis : [
                    {
                        type : 'category',
                        data : nameEchart,
                        axisTick: {
                            alignWithLabel: true
                        },
                        axisLabel: {
                            interval: 0,
                            rotate: 45
                        },
                    }
                ],
                yAxis : [
                    {
                        type : 'value'
                    }
                ],
                series : [
                    {
                        name: this.parameters.data['title'],
                        type: this.parameters.data['type'],
                        barWidth: '40%',
                        data: valuesEchart
                    }
                ]
            };

            this.renderEchart(option);
        },

        renderEchart: function (option) {
            var _this = this;

            // based on prepared DOM, initialize echarts instance use configuration item and data specified to show chart
            var eChart = echarts.init(_this.$('#echart_'+_this.parameters.data['elementId'])[0]).setOption(option);
        }
    });

})(jQuery, this, this.document);

/**
* Class EventSessionsWindow extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.EventSessionsWindow = Backbone.View.extend({

        el: '#modal-form',
        events: {
            'submit #form-modal-all': 'onSubmit',
            'click .cancel-action': 'onModalDestroy',
            'apply.daterangepicker #fecha_inicio_sesion': 'onDate',
		},
        parameters: {
            template: _.template( ($('#form-modal-session-event-tpl').html() || '') ),
            dataFilter: { },
            data: { },
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {
            _.bindAll(this, 'render');

            // extends attributtes
            if( opts !== undefined && _.isObject(opts.parameters) )
                this.parameters = _.extend({}, this.parameters, opts.parameters );

            // Init attributes
            this.$formModal = this.$('#form-modal-all');

            // Init Attributes
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };

            this.listenTo( this.model, 'request', this.loadSpinner );
            this.listenTo( this.model, 'sync', this.responseServer);
        },

        /*
        * Render View Element
        */
        render: function() {

            var _this = this;

            var attributes = {};

            var fecha_evento = {};

            // extend attributes confirm window
            if( this.model instanceof Backbone.Model ) _.extend(attributes, this.model.toJSON());

            // Change modal text and content
            this.$el.find('.modal-title').html('Agregar sesión');
            this.$el.find('.content-modal').html( this.parameters.template(attributes) );

            this.$el.modal("show");
            this.ready();

            fecha_evento['fecha_evento'] = this.model.get('fecha_evento');
            fecha_evento['fecha_fin_evento'] = this.model.get('fecha_fin_evento');
            _.extend(fecha_evento, this.parameters.data);

            $('#fecha_inicio_sesion').daterangepicker({
                startDate: fecha_evento['fecha_evento'],
                minDate: fecha_evento['fecha_evento'],
                maxDate: fecha_evento['fecha_fin_evento'],
                singleDatePicker: true,
                locale: {
                    format: 'YYYY-MM-DD'
                }
            });

            $('.dateTimeInitHour').on('dp.change', function(e){
                var hours = e.date._d.getHours();
                var minutes = e.date._d.getMinutes();
                _this.onHour(hours, minutes);
            });

            return this;
        },

        /**
        * fires libraries js
        */
        ready: function () {
            // input mask
            this.$(":input").inputmask();

            // reload plugins
            if( typeof(window.initComponent.datepickerTrigger) == 'function'){
                window.initComponent.datepickerTrigger();
            }

            if( typeof(window.initComponent.datetimepickerTrigger) == 'function'){
                window.initComponent.datetimepickerTrigger();
            }
        },

        loadSpinner: function () {
            window.Misc.setSpinner( this.$el );
        },

        /**
         * response of the server
         */
        responseServer: function ( model, resp, opts ) {

            //complete proccess
            window.Misc.removeSpinner({
                'wrap': this.$el,
                'direct': false
            });
        },

        /*
            Funcion encargada de validacion de Fechas
            @backend01
         */

        onDate: function (e) {
            e.preventDefault();
            _.extend(fecha_evento, this.parameters.data);
            var initDate = $(e.target).val();
            $('#fecha_fin_sesion').daterangepicker({
                startDate: initDate,
                minDate: initDate,
                maxDate: fecha_evento['fecha_fin_evento'],
                singleDatePicker: true,
                locale: {
                    format: 'YYYY-MM-DD'
                }
            });
        },

        onHour: function(hour, minutes) {
            $('.dateTimeEndHour').data('DateTimePicker').minDate(hour + ':' + minutes);
            $('.dateTimeEndHour').data('DateTimePicker').date(hour + ':' + minutes);
        },


        /*
        * Submit data
        */
        onSubmit: function (e) {
            e.preventDefault();
            var _this = this,
                data = window.Misc.formToJson( this.$formModal );
                data['codigo_evento'] = this.model.get('codigo_evento');
                _.extend(data, this.parameters.data);
            this.model.save(data, {wait: true, patch: true,
                success: function (model, resp) {
                    // complete proccess
                    window.Misc.removeSpinner({
                        'wrap': _this.$el,
                        'direct': false
                    });

                    _this.$el.modal().off();
                    _this.$el.modal('hide');

                    // response success or error
                    var type = resp.success ? 'success' : 'alert',
                        text = resp.success ?
                            (resp.message !== undefined ? resp.message : '...')
                            : resp.errors;

                    if( _.isObject( resp.errors ) ){

                        var listError = '<ul>';

                        $.each(resp.errors, function(field, item) {
                             listError += '<li>'+ item[0] +'</li>';
                        });
                        listError += '</ul>';

                        text = listError;
                    }

                    var config = {
                        'text': text,
                        'type': type
                    }
                    confCrop =  $.extend({}, _this.configAlert, config);

                    //complete proccess
                    if( resp.success !== undefined ){
                        if( resp.success ){
                            window.Misc.showAlertBox( confCrop );
                        }else{
                            window.Misc.showAlertBox( confCrop );

                        }
                    }
                }
            });
        },

        onModalDestroy: function (e){
            this.$el.modal().off();
        }
   });

})(jQuery, this, this.document);

/**
* Class FilterData extends of Backbone View
* @author TuProyecto || Desarrollador : @krobing
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

	app.FilterData = Backbone.View.extend({

		className: 'block-filters-choice',
		events: {
			'change select.change-choice': 'onChoice',
			'change .check-filter': 'onChecked',
			'keydown .keyup-search': 'onSearchName',
			'click .clean-filters': 'onCleanFilters',
            'click .btn-search': 'onSearchName'
		},
		parameters: {
			nameForm: '',
			dataFilter: {},
			callBackFilter: null
		},
		searching: false,
		oldXhr: false,

		/**
		* Constructor Method
		*/
		initialize: function(opts) {

			if(opts !== undefined && _.isObject(opts.parameters))
				this.parameters = _.extend({}, this.parameters, opts.parameters);

			//Init Attributes
			this.$formFilter = this.$(this.parameters.nameForm);

			// delegate events
			this.events['submit '+ this.parameters.nameForm] = 'onSubmitFilter';
			this.undelegateEvents();
			this.delegateEvents(this.events);

			// Events Listener
			// this.listenTo( this.collection, 'add', this.addOne );
			this.listenTo( this.collection, 'reset', this.render );
			this.listenTo( this.collection, 'request', this.requestServer );
			this.listenTo( this.collection, 'sync', this.responseServer );

			this.render();
            this.fillFields();
		},

		/*
		* Render View Element
		*/
		render: function () {

			return this;
		},

        fillFields: function () {
            _.each(this.parameters.dataFilter, function (value, name) {
                this.$formFilter.find('[name="'+ name +'"]').val(value);
            }.bind(this));
        },

		/**
		* request server
		*/
		requestServer: function (target, xhr, opts) {

			if(this.oldXhr) this.oldXhr.abort();
			delete this.oldXhr;

			this.oldXhr = xhr;
		},

		// response server
		responseServer: function (target, resp, opts) {

			this.$(this.parameters.nameForm).find(':submit').removeClass('disabled');
		},

		/**
		* on submit form
		*/
		onSubmitFilter: function (e) {
			e.preventDefault();

			var $formFilter = $(e.target);

			this.filter( $formFilter );
		},

		/**
		* change options on selects
		*/
		onChoice: function (e) {

		   var $formFilter = $(e.currentTarget).closest('form');

		   this.filter( $formFilter );
		},

		/**
		* change checked option filters
		*/
		onChecked: function (e) {

			var $formFilter = $(e.currentTarget).closest('form'),
				$check = $(e.target),
				replaces = {};

			replaces[ $check.attr('name') ] = $check.prop('checked');

			this.filter( $formFilter, replaces);
		},

		/**
		* with each key up filter
		*/
		onSearchName: function (e) {

			var $formFilter = $(e.currentTarget).closest('form');

			this.searchTimeout( $formFilter );
		},

		/**
		* clean data filters
		*/
		onCleanFilters: function (e){
			e.preventDefault();
			var $formFilter = $(e.currentTarget).closest('form');

			// reset fields
			this.resetFields($formFilter);

			this.filter( $formFilter, 'reset' );
		},

		/**
		* filter form data
		* @param Object|jQuery $formFilter
		*/
		filter: function ($formFilter, replaces) {

			replaces || (replaces = {});

			var _this = this,
				data = window.Misc.formToJson( $formFilter );

			// replace data attributes
			if( _.isObject(replaces) ) {
				_.each(replaces, function (value, key) {
					if( value == false ) data[ key ] = '';
				});
			}else if( replaces.toLowerCase() == 'reset' ) {
				this.parameters.dataFilter = {};
			}

			// extend dataFilter
			_.extend(this.parameters.dataFilter, data);

			// delete form token
			if( ({}).hasOwnProperty.call(this.parameters.dataFilter, '_token') ) {
				delete this.parameters.dataFilter['_token'];
			}

			// detele empty params
			_.each(_this.parameters.dataFilter, function (value, key) {

				if( value == '' || value === null || value === undefined ) {
					delete _this.parameters.dataFilter[key];
				}
			});

			$formFilter.find(':submit').addClass('disabled');

			if( typeof this.parameters.callBackFilter == 'function' ) {
				this.parameters.callBackFilter.call(null, this.parameters.dataFilter );

			}else {
				if( Backbone.PageableCollection !== undefined && this.collection instanceof Backbone.PageableCollection ) {
					this.collection.getFirstPage( {reset:true, data:this.parameters.dataFilter} );
					return;
				}

				this.collection.fetch(this.parameters.dataFilter, {reset:true, wait:true});
			}
		},

		/**
		* searching in a time established
		* @param $formFilter Element
		* @param replace Object
		*/
		searchTimeout: function ($formFilter, replaces) {

			window.clearTimeout( this.searching );
			delete this.searching;

			this.searching = window.setTimeout(function () {

	   			this.filter( $formFilter, replaces);

			}.bind(this), 500);
		},

		/**
		* reset form fields
		* @param parentForm Element
		*/
		resetFields: function (parentForm) {
			// reset inputs
			var $resetedInputs = $(':input', parentForm).not(':button, :submit, :reset, :hidden, :checkbox, :radio, .select-dropdown').val('');

			// reset selects
			parentForm[0].reset();
			$(parentForm).find('select').trigger('change.select2')
										.prop('selectedIndex', 0);
		}
	});

})(jQuery, this, this.document);

/**
* Class FormSampleWindow extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.FormSampleWindow = Backbone.View.extend({
        el: '#modal-form',
        events: {
            'submit #form-modal-all': 'onSubmit',
            'click .cancel-action': 'onModalDestroy'
		},
        parameters: {
            data: {},
            title: '',
            edit: false,
            template: '',
            dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {

            // extends attributtes
            if( opts !== undefined && _.isObject(opts.parameters) ){
                this.parameters = _.extend({}, this.parameters, opts.parameters );
            }

            // Init attributes
            this.$formModal = this.$('#form-modal-all');

            // Init Attributes
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };
        },

        /*
        * Render View Element
        */
        render: function() {
            var attributes = this.model.toJSON();

            this.$el.find('.modal-title').html(this.parameters.title);
            this.$el.find('.content-modal').html(this.parameters.template( attributes ));
            this.$el.modal("show").removeAttr('tabindex');

            return this;
        },

        /**
        * fires libraries js
        */
        ready: function () {
            // reload plugins
            if( typeof(window.initComponent.autosizeTrigger) == 'function'){
                window.initComponent.autosizeTrigger();
            }
        },

        /*
        * Submit data
        */
        onSubmit: function (e) {
            e.preventDefault();

            window.Misc.setSpinner( this.$el );

            var _this = this,
                data = window.Misc.formToJson( this.$formModal );

            _.extend(data, this.parameters);

            this.model.save(data, {wait: true,
                success: function (model, resp) {
                    // complete proccess
                    window.Misc.removeSpinner({
                        'wrap': _this.$el,
                        'direct': false
                    });

                    _this.$el.modal().off();
                    _this.$el.modal('hide');

                    // response success or error
                    var type = resp.success ? 'success' : 'alert',
                        text = resp.success ?
                            (resp.message !== undefined ? resp.message : '...')
                            : resp.errors;

                    if( _.isObject( resp.errors ) ){

                        var listError = '<ul>';

                        $.each(resp.errors, function(field, item) {
                            listError += '<li>'+ item[0] +'</li>';
                        });
                        listError += '</ul>';

                        text = listError;
                    }

                    var config = {
                        'text': text,
                        'type': type
                    }
                    confCrop =  $.extend({}, _this.configAlert, config);

                    //complete proccess
                    if( resp.success !== undefined ){
                        if( resp.success ){
                            window.Misc.showAlertBox( confCrop );
                        }else{
                            window.Misc.showAlertBox( confCrop );
                        }
                    }
                }
            });
        },

        onModalDestroy: function (e){
            this.$el.modal().off();
        }
   });

})(jQuery, this, this.document);
/**
* Class FormVersionsWindow extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.FormWindow = Backbone.View.extend({
        el: '#modal-form',
        template: _.template( ($('#form-modal-group-tpl').html() || '') ),
        templateConfirmRemove: _.template( ($('#confirmation-remove-group-tpl').html() || '') ),
        events: {
            'submit #form-modal-all': 'onSubmit',
            'click .cancel-action': 'onModalDestroy'
		},
        parameters: {
            data: {},
            title: '',
            dataFilter: {},
            groups: []
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {

            _.bindAll(this, 'render');

            // extends attributtes
            if( opts !== undefined && _.isObject(opts.parameters) ){
                this.parameters = _.extend({}, this.parameters, opts.parameters );
            }

            // Init attributes
            this.$formModal = this.$('#form-modal-all');

            // Init Attributes
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };

            // Collections

            this.formQuestionGroup = new app.FormQuestionGroupsList;

            // View

            // this.formViewGroup = new app.FormGroup({
            //     el: '#pagination',
            //     tagName: 'section',
            //     model: this.model,
            //     collection: this.formQuestionGroup,
            // });
        },

        /*
        * Render View Element
        */
        render: function() {
            var remove = this.parameters.data.remove, removeQuestion = this.parameters.data.removeQuestion;
            this.$el.find('.modal-title').html(this.parameters.title);

            if (!remove && !removeQuestion) {
                this.$el.find('.content-modal').html(this.template(this.model.toJSON()));

                // render editor
                ReactDOM.render(React.createElement(SimpleEditor, {
                    content: this.model,
                    formCreate: this.$formModal,
                    nameField: "nombre_grupo_pregunta_encuesta",
                    minHeight: 50,
                    value: this.model.get('nombre_grupo_pregunta_encuesta'),
                    column: "col-md-12",
                    previewHide: true,
                    required: true
                }, null), document.getElementById('title-question-group'));

                // render editor
                ReactDOM.render(React.createElement(SimpleEditor, {
                    content: this.model,
                    formCreate: this.$formModal,
                    nameField: "desc_grupo_pregunta_encuesta",
                    value: this.model.get('desc_grupo_pregunta_encuesta'),
                    column: "col-md-12",
                    previewHide: true
                }, null), document.getElementById('description-question-group'));

            } else {
                this.$el.find('.content-modal').html(this.parameters.template);
            }
            this.$el.modal("show").removeAttr('tabindex');

            return this;
        },

        /**
        * fires libraries js
        */
        ready: function () {
            // reload plugins
            if( typeof(window.initComponent.autosizeTrigger) == 'function'){
                window.initComponent.autosizeTrigger();
            }
        },

        /*
        * Submit data
        */
        onSubmit: function (e) {
            e.preventDefault();
            window.Misc.setSpinner( this.$formModal );

            var _this = this,
                data = window.Misc.formToJson( this.$formModal ),
                group = 0, attributes = {},

            group = group + 1;
            _.extend(attributes, this.parameters.data, data);

            if (!attributes.update && !attributes.remove && !attributes.removeQuestion) {
                this.model.save(attributes, {
                    wait: true, type: 'POST', success: function (model, resp) {

                        var view = new app.FormGroup({
                           el: '#pagination',
                           tagName: 'section',
                           model: _this.model,
                           collection: _this.formQuestionGroup,
                        });

                        _this.formQuestionGroup.add(model);

                        // complete proccess

                        window.Misc.removeSpinner({
                            'wrap': _this.$formModal,
                            'direct': false
                        });

                        _this.$el.modal().off();
                        _this.$el.modal('hide');

                        // response success or error

                        var type = resp.success ? 'success' : 'alert',
                            text = resp.success ?
                                (resp.message !== undefined ? resp.message : '...')
                                : resp.errors;

                        if (_.isObject(resp.errors)) {

                            var listError = '<ul>';

                            $.each(resp.errors, function (field, item) {
                                listError += '<li>' + item[0] + '</li>';
                            });
                            listError += '</ul>';

                            text = listError;
                        }

                        var config = {
                            'text': text,
                            'type': type
                        }
                        confCrop = _.extend({}, _this.configAlert, config);

                        //complete proccess

                        if (resp.success !== undefined) {
                            if (resp.success) {
                                window.Misc.showAlertBox(confCrop);
                            } else {
                                window.Misc.showAlertBox(confCrop);
                            }
                        }
                    }
                });
            } else if (attributes.update && !attributes.remove && !attributes.removeQuestion) {
                this.model.save(attributes, {
                    wait: true, patch: true, success: function (model, resp) {

                        var view = new app.FormGroup({ el: '#pagination', collection: _this.formQuestionGroup });
                        _this.formQuestionGroup.reset(model);

                        // complete proccess

                        window.Misc.removeSpinner({
                            'wrap': _this.$el,
                            'direct': false
                        });

                        _this.$el.modal().off();
                        _this.$el.modal('hide');

                        // response success or error

                        var type = resp.success ? 'success' : 'alert',
                            text = resp.success ?
                                (resp.message !== undefined ? resp.message : '...')
                                : resp.errors;

                        if (_.isObject(resp.errors)) {

                            var listError = '<ul>';

                            $.each(resp.errors, function (field, item) {
                                listError += '<li>' + item[0] + '</li>';
                            });
                            listError += '</ul>';

                            text = listError;
                        }

                        var config = {
                            'text': text,
                            'type': type
                        }
                        confCrop = _.extend({}, _this.configAlert, config);

                        //complete proccess

                        if (resp.success !== undefined) {
                            if (resp.success) {
                                window.Misc.showAlertBox(confCrop);
                            } else {
                                window.Misc.showAlertBox(confCrop);
                            }
                        }
                    }
                });
            } else if (attributes.remove && !attributes.update && !attributes.removeQuestion) {
                this.model.set({ codigo_grupo_pregunta_encuesta: this.parameters.data.group },  {silent: true});
                this.model.destroy( { wait: true, success: function(model, resp) {

                        var view = new app.FormGroup({ el: '#pagination', collection: _this.formQuestionGroup });
                        view.onDelete(model.get('codigo_grupo_pregunta_encuesta'));

                        // complete proccess

                        window.Misc.removeSpinner({
                            'wrap': _this.$el,
                            'direct': false
                        });

                        _this.$el.modal().off();
                        _this.$el.modal('hide');

                        // response success or error

                        var type = resp.success ? 'success' : 'alert',
                            text = resp.success ?
                                (resp.message !== undefined ? resp.message : '...')
                                : resp.errors;

                        if (_.isObject(resp.errors)) {

                            var listError = '<ul>';

                            $.each(resp.errors, function (field, item) {
                                listError += '<li>' + item[0] + '</li>';
                            });
                            listError += '</ul>';

                            text = listError;
                        }

                        var config = {
                            'text': text,
                            'type': type
                        }
                        confCrop = _.extend({}, _this.configAlert, config);

                        //complete proccess

                        if (resp.success !== undefined) {
                            if (resp.success) {
                                window.Misc.showAlertBox(confCrop);
                            } else {
                                window.Misc.showAlertBox(confCrop);
                            }
                        }
                    }
                });
            } else if (!attributes.remove && !attributes.update && attributes.removeQuestion) {

                this.model.set({ codigo_pregunta_encuesta: this.parameters.data.question }, { silent: true });
                this.model.destroy( { wait: true, success: function(model, resp) {

                    if (this.formQuestionItemView instanceof Backbone.View) {
                        // console.log('Vista instanciada');
                        this.formQuestionItemView.stopListening();
                        this.formQuestionItemView.undelegateEvents();
                    }

                    this.formQuestionItemView = new app.FormQuestionItem({
                        model: model,
                        parameters: {
                            respDestroy: resp
                        }
                    });

                    this.formQuestionItemView.onDeleteQuestion(model);

                        // complete proccess

                        window.Misc.removeSpinner({
                            'wrap': _this.$el,
                            'direct': false
                        });

                        _this.$el.modal().off();
                        _this.$el.modal('hide');

                        _this.$el.find('.modal-backdrop').remove();

                        // response success or error

                        var type = resp.success ? 'success' : 'alert',
                            text = resp.success ?
                                (resp.message !== undefined ? resp.message : '...')
                                : resp.errors;

                        if (_.isObject(resp.errors)) {

                            var listError = '<ul>';

                            $.each(resp.errors, function (field, item) {
                                listError += '<li>' + item[0] + '</li>';
                            });
                            listError += '</ul>';

                            text = listError;
                        }

                        var config = {
                            'text': text,
                            'type': type
                        }
                        confCrop = _.extend({}, _this.configAlert, config);

                        //complete proccess

                        if (resp.success !== undefined) {
                            if (resp.success) {
                                window.Misc.showAlertBox(confCrop);
                            } else {
                                window.Misc.showAlertBox(confCrop);
                            }
                        }
                    }
                });
            }
        },

        onModalDestroy: function (e){
            e.preventDefault();

            this.$el.modal().off();
        },
   });

})(jQuery, this, this.document);

/**
* Class GlobalView  of Backbone
* @author KOI || @dropecamargo
* @link http://koi-ti.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.GlobalView = Backbone.View.extend({

		el: 'body',
		events: {
			'click #menu_toggle': 'clickSidebar'
		},

        /**
        * Constructor Method
        */
		initialize: function() {
			// Initialize
		},	

		clickSidebar: function(e) {
			e.preventDefault();

			var expiration = new Date();
			expiration.setFullYear(expiration.getFullYear() + 1);

			// Create or update the cookie:
			document.cookie = "menu_toggle=" + (this.$el.hasClass('nav-md') ? 'nav-md' : 'nav-sm') + "; path=/; expires=" + expiration.toUTCString();
		}
    });


})(jQuery, this, this.document);

/**
* Class LoginView extends of Backbone View
* @author TuProyecto || Desarrollador : @dropecamargo
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.LoginView = Backbone.View.extend({

        el: '.login_wrapper',
        events:{

        },

        /**
        * Constructor Method
        */
        initialize : function() {
            // Google recaptcha
            if( this.$('.widget-login-recaptcha').length )
            {
                var widgetGRecaptcha = this.$('.widget-login-recaptcha')[0];
                setTimeout(function() {
                    grecaptcha.render(widgetGRecaptcha, {
                        'sitekey' : $(widgetGRecaptcha).data('key-recaptcha'),
                        'size': 'invisible',
                        'callback' : this.onLogin
                    })
                }.bind(this), 100)
            }
        },

        /*
        * Render View Element
        */
        render: function() {
            //
        },

        /*
        * Event onLogin
        */
        onLogin: function(token) {
            // Google recaptcha
            this.$('#form-login-account').submit();
        }
    });


})(jQuery, this, this.document);

/**
* Class Paginator extends of Backbone View
* @author TuProyecto || Desarrollador : @krobing
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.Paginator = Backbone.View.extend({

        tagName: 'ul' ,
        className: 'pagination',
        template: _.template( ($('#pagination-tpl').html() || '') ),
        maxLen: 8,
        events: {
            'click .arrow.start-page a': 'onStartPage',
            'click .arrow.end-page a': 'onEndPage',
            'click .arrow.prev-page a': 'onPrevPage',
            'click .arrow.next-page a': 'onNextPage',
            'click li:not(.arrow) a': 'onGetPage'
        },
        parameters: {
            nameForm: '',
            data: {}
        },

        /**
        * Constructor Method
        */
        initialize: function(opts){
            _.bindAll(this, 'onReasignLen');

            // extend view parameters
            if( opts !== undefined && _.isObject(opts.parameters) )
                this.parameters = $.extend({}, this.parameters, opts.parameters);

            if( ! this.collection instanceof Backbone.PageableCollection )
                return;

            //Init Attributes
            this.$formFilter = this.parameters['nameForm'];

            // Events Listener
            this.listenTo( this.collection, 'reset', this.render );
            this.listenTo( this.collection, 'pageable:state:change', this.updatedState );

            // handler with resize window event
            this.onReasignLen();
            $(window).off('resize load', this.onReasignLen);
            $(window).on('resize load', this.onReasignLen);
        },

        /*
        * Render View Element
        */
        render: function () {
            var items = this.buildItems();
            var attributes = { items: items };
            this.$el.html( this.template(attributes) );

            this.$el.find('li.arrow').removeClass('unavailable')
                                     .addClass('waves-effect')
                                     .find('a').removeClass('disabled');

            if( this.collection.state.totalPages != this.collection.state.currentPage ){
                this.$el.find('li.current.active').addClass('unavailable disabled')
                                                        .removeClass('waves-effect')
                                                    .find('a').addClass('disabled').attr('readonly', true);
            }

            if( this.collection.state.firstPage == this.collection.state.currentPage ){
                this.$el.find('li.arrow.prev-page, li.arrow.start-page').addClass('unavailable disabled')
                                                        .removeClass('waves-effect')
                                                    .find('a').addClass('disabled');
            }

            if( this.collection.state.lastPage == this.collection.state.currentPage ){
                this.$el.find('li.arrow.next-page, li.arrow.end-page').addClass('unavailable disabled')
                                                        .removeClass('waves-effect')
                                                   .find('a').addClass('disabled');
            }

            return this;
        },

        /**
        * to calculate split on pagination
        */
        calSplit: function (start) {

            var splitAt = [],
                len = this.collection.state.totalPages,
                maxLen1_2 = Math.floor(this.maxLen/2),
                startPag = 0;
                maxLen1_2End = len - maxLen1_2;

            splitAt[0] = maxLen1_2;
            startPag = this.collection.state.currentPage - maxLen1_2 > 0 ? this.collection.state.currentPage - maxLen1_2 : 0;

            if( this.collection.state.currentPage >= maxLen1_2 ){
                splitAt[0] = this.collection.state.currentPage + 1;
            }
            splitAt[1] = maxLen1_2End;

            return {
                'startPag': startPag,
                'splitAt': splitAt
            };
        },

        /**
        * build pagination items object
        */
        buildItems: function () {
            var items = new Array(),
                startPag = 0,
                splitAt = [0,0],
                flagHellip = true;

            confPagination = this.calSplit();
            startPag = confPagination.startPag;
            splitAt = confPagination.splitAt;

            for (var i=startPag, len=this.collection.state.totalPages; i < len; i++) {

                if( i > splitAt[0] && i <= splitAt[1] ){

                    if( flagHellip ){
                        items.push({
                            indx: '',
                            title: '...',
                            classes: 'unavailable'
                        });
                        flagHellip = false;
                    }
                    continue;
                }

                items.push({
                    indx: i,
                    title: i+1,
                    classes: this.collection.state.currentPage == i ? 'current active' : ''
                });
            }

            return items;
        },

        /**
        * re asign length for mobile resolution
        */
        onReasignLen: function (e) {

            // if browser window is least 1024px
            if( $(window).width() <= 480 ) {
                this.maxLen = 4;
            }else if( $(window).width() <= 640 ) {
                this.maxLen = 6;
            } else {
                this.maxLen = 8;
            }

            // reload pagination
            this.render();
        },

        /**
        * event to fetch start page
        */
        onStartPage: function (e) {
            e.preventDefault();
            e.stopPropagation();

            this.dataFilter = window.Misc.formToJson( this.$formFilter );

            if( this.dataFilter !== undefined ) {
                this.parameters.dataFilter = this.dataFilter;
            }else{
                this.parameters.dataFilter = this.parameters.data;
            }

            this.collection.getFirstPage({reset:true, data: this.parameters.dataFilter});
        },

        /**
        * event to fetch end page
        */
        onEndPage: function (e) {
            e.preventDefault();
            e.stopPropagation();

            this.dataFilter = window.Misc.formToJson( this.$formFilter );

            if( this.dataFilter !== undefined ) {
                this.parameters.dataFilter = this.dataFilter;
            }else{
                this.parameters.dataFilter = this.parameters.data;
            }

            this.collection.getLastPage({reset:true, data: this.parameters.dataFilter});
        },

        /**
        * event to fetch the previous page
        */
        onPrevPage: function (e) {
            e.preventDefault();
            e.stopPropagation();

            var _this = this,
                $link = $(e.currentTarget);

            this.dataFilter = window.Misc.formToJson( this.$formFilter );

            if( Object.keys(this.dataFilter).length > 2 && this.dataFilter !== undefined ) {
                this.parameters.dataFilter = _.extend(this.dataFilter, this.parameters.data);
            }else{
                this.parameters.dataFilter = this.parameters.data;
            }

            if(this.collection.state.currentPage > this.collection.state.firstPage){
                this.collection.getPreviousPage({reset:true, data: this.parameters.dataFilter});
                this.updatedState();
            }
        },

        /**
        * event to fetch the next page
        */
        onNextPage: function (e) {
            e.preventDefault();
            e.stopPropagation();

            var _this = this,
                $link = $(e.currentTarget);

            this.dataFilter = window.Misc.formToJson( this.$formFilter );

            if( Object.keys(this.dataFilter).length > 2 && this.dataFilter !== undefined ) {
                this.parameters.dataFilter = _.extend(this.dataFilter, this.parameters.data);
            }else{
                this.parameters.dataFilter = this.parameters.data;
            }

            if(this.collection.state.currentPage < this.collection.state.lastPage){
                this.collection.getNextPage({reset:true, data: this.parameters.dataFilter});
                this.updatedState();
            }
        },

        /**
        * event to fecth a page
        */
        onGetPage: function (e) {
            e.preventDefault();
            e.stopPropagation();

            var indx = $(e.currentTarget).attr('href').replace(/^#/, '');

            this.dataFilter = window.Misc.formToJson( this.$formFilter );

            if( Object.keys(this.dataFilter).length > 2 && this.dataFilter !== undefined ) {
                this.parameters.dataFilter = _.extend(this.dataFilter, this.parameters.data);
            }else{
                this.parameters.dataFilter = this.parameters.data;
            }

            this.collection.getPage(parseInt(indx), {reset: true, data: this.parameters.dataFilter});
        },

        /**
        * State change event
        */
        updatedState: function (newStates) {
            var currentPage = this.collection.state.currentPage,
                firstPage = this.collection.state.firstPage;

            if ( Object.keys(this.parameters.data).length > 0 ) {
                app.AppRouter.navigate(
                    Backbone.history.fragment.split('?')[0] + '?' + $.param(_.extend(
                        this.parameters.data,
                        currentPage > firstPage ? {page: (firstPage && currentPage) || currentPage + 1} : delete this.parameters.data.page
                    )),
                    { trigger: false, replace: true }
                )
            }
        }
    });

})(jQuery, this, this.document);

/**
* Class ProgramPhasesWindow extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.ProgramPhasesWindow = Backbone.View.extend({

        el: '#modal-form',
        templateAttachment: _.template( ($('#form-modal-phase-attachment-tpl').html() || '') ),
        templateAddPhase: _.template( ($('#form-modal-phase-tpl').html() || '') ),
        events: {
            'submit #form-modal-all': 'onSubmit',
            'click .cancel-action': 'onModalDestroy',
            'ifChanged #edicion_formulario_registro': 'onFormEdition'
		},
        parameters: {
            template: 'templateAttachment',
            dataFilter: { },
            data: { },
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {
            _.bindAll(this, 'render');

            // extends attributtes
            if( opts !== undefined && _.isObject(opts.parameters) )
                this.parameters = _.extend({}, this.parameters, opts.parameters );

            // Init attributes
            this.$formModal = this.$('#form-modal-all');

            this.modelPhase = new app.PhaseModel;

            this.listenTo( this.model, 'sync', this.responseServer);
            this.listenTo( this.model, 'request', this.loadSpinner );

            // Init Attributes
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };
        },

        /*
        * Render View Element
        */
        render: function() {
            var _this = this;

            var attributes = {};

            // extend attributes confirm window
            if (this.model instanceof Backbone.Model) _.extend(attributes, this.model.toJSON());

            if (this.parameters.data.action === false) {

                var data_resource = this.parameters.data_resource[0] != undefined ? this.parameters.data_resource[0] : this.parameters.data_resource;
                attributes.codigo_fase = data_resource.codigo_fase;
                attributes.codigo_adjunto = data_resource.codigo_adjunto;
                attributes.direccion_adjunto = data_resource.direccion_adjunto;
                attributes.codigo_tipo_adjunto = data_resource.codigo_tipo_adjunto;
                attributes.nombre_adjunto = data_resource.nombre_adjunto;
                attributes.codigo_recurso_fase = data_resource.codigo_recurso_fase;
                attributes.tipo_recurso_phase = data_resource.codigo_tipo_recurso_fase;
                attributes.nombre_recurso_fase = data_resource.nombre_recurso_fase;
                attributes.nombre_fase = data_resource.nombre_fase;
                attributes.descripcion_adjunto_fase = data_resource.descripcion_adjunto_fase;
                attributes.fecha_inicio_fase = data_resource.fecha_inicio_fase;
                attributes.fecha_fin_fase = data_resource.fecha_fin_fase;
                attributes.codigo_privacidad_contenido = data_resource.codigo_privacidad_contenido;
                attributes.codigo_evaluacion_emprendimiento = data_resource.codigo_evaluacion_emprendimiento;
                attributes.rango_superior_evaluacion = data_resource.rango_superior_evaluacion;
                attributes.rango_inferior_evaluacion = data_resource.rango_inferior_evaluacion;
                attributes.numero_maximo_evaluadores = data_resource.numero_maximo_evaluadores;
                attributes.asignacion_especialidad = data_resource.asignacion_especialidad;
                attributes.fase_entidad_editable = data_resource.fase_entidad_editable;
                attributes.edicion_formulario_registro = data_resource.edicion_formulario_registro;
                attributes.resumen_fase = data_resource.resumen_fase;
                attributes.descripcion_fase = data_resource.descripcion_fase;
                attributes.fecha_edicion_formulario_registro = data_resource.fecha_edicion_formulario_registro;
            }

            // Change modal text and content
            this.$el.find('.modal-title').html('Agregar fase');

            this.$el.find('.content-modal').html( this[this.parameters.template]( attributes ) );

            this.$el.modal("show").removeAttr('tabindex');
            this.ready();

            if (this.parameters.template == 'templateAddPhase' && this.parameters.data.action == true) {

                // render editor
                ReactDOM.render(React.createElement(ProjectEditor, {
                    content: this.model,
                    formCreate: this.$formModal,
                    value: this.model.get('descripcion_fase'),
                    nameField: "descripcion_fase",
                    column: "col-md-12",
                    previewHide: true,
                    required: true
                }, null), document.getElementById('description-fase-editor'));

                if( !_.isUndefined(this.model.id) ){
                    this.$el.find('input[name=descripcion_fase]').val( this.model.get('descripcion_fase') );

                    if(this.model.get('edicion_formulario_registro')){
                        this.optionFormEditionDate( this.model.get('fecha_edicion_formulario_registro') );
                    }
                }
            } else if (this.parameters.template == 'templateAddPhase' && this.parameters.data.action == false) {
                // render editor
                ReactDOM.render(React.createElement(ProjectEditor, {
                    content: this.model,
                    formCreate: this.$formModal,
                    value: attributes.descripcion_fase,
                    nameField: "descripcion_fase",
                    column: "col-md-12",
                    previewHide: true,
                    required: true
                }, null), document.getElementById('description-fase-editor'));

                if( !_.isUndefined(attributes.codigo_fase) ){
                    this.$el.find('input[name=descripcion_fase]').val( 'Pureba' );

                    if(attributes.edicion_formulario_registro){
                        this.optionFormEditionDate( attributes.fecha_edicion_formulario_registro );
                    }
                }
            }

            return this;
        },

        /**
        * fires libraries js
        */
        ready: function () {
            // reload plugins
            if(typeof window.initComponent.select2Trigger == 'function' ){
                window.initComponent.select2Trigger();
            }

            if( typeof(window.initComponent.datepickerTrigger) == 'function'){
                window.initComponent.datepickerTrigger();
            }

            if( typeof window.initComponent.icheckTrigger == 'function' ){
                window.initComponent.icheckTrigger();
            }
        },

        /**
        * Display input date edition form create
        */
        onFormEdition: function (e) {

            if($(e.target).is(':checked')){
                this.optionFormEditionDate();
            }else{
                $('#form-edition-date').remove();
            }
        },

        /*
        * Display input date edition form edit
        */
        optionFormEditionDate: function (param) {
            var itemFormEditionDate = _.template( ($('#item-registry-form-edition-date-tpl').html() || '') );
            var wrapFormEditionDate = this.$el.find('#registry-form-edition-date');
            wrapFormEditionDate.html( itemFormEditionDate );
            this.ready();

            if(param){
                $('#form-edition-date').find('#fecha_edicion_formulario_registro').val(param);
            }
        },
        /*
        * Submit data
        */
        onSubmit: function (e) {
            e.preventDefault();

            var _this = this,
                data = window.Misc.formToJson( this.$formModal );
                data['codigo_adjunto'] = this.model.get('codigo_adjunto');
                data['codigo_convocatoria'] = this.model.get('codigo_convocatoria');
                _.extend(data, this.parameters.data);

            this.model.save(data, {wait: true, patch: true,
                success: function (model, resp) {
                    // complete proccess
                    window.Misc.removeSpinner({
                        'wrap': _this.$el,
                        'direct': false
                    });

                    _this.$el.modal().off();
                    _this.$el.modal('hide');

                    // response success or error
                    var type = resp.success ? 'success' : 'alert',
                        text = resp.success ?
                            (resp.message !== undefined ? resp.message : '...')
                            : resp.errors;

                    if( _.isObject( resp.errors ) ){

                        var listError = '<ul>';

                        $.each(resp.errors, function(field, item) {
                             listError += '<li>'+ item[0] +'</li>';
                        });
                        listError += '</ul>';

                        text = listError;
                    }

                    var config = {
                        'text': text,
                        'type': type
                    }
                    confCrop =  $.extend({}, _this.configAlert, config);

                    //complete proccess
                    if( resp.success !== undefined ){
                        if( resp.success ){
                            window.Misc.showAlertBox( confCrop );

                            if (resp.redirect) {
                                window.Misc.redirect( app.AppRouter.navigate( Route.route('convocatoria.edit',{convocatorium: data['codigo_convocatoria']}) ) )
                            }
                        }else{
                            window.Misc.showAlertBox( confCrop );

                        }
                    }
                }
            });
        },

        onModalDestroy: function (e){
            this.$el.modal().off();
        },

        loadSpinner: function () {
            window.Misc.setSpinner( this.$el );
        },

        responseServer: function(model, resp, opts) {
            //complete proccess
            window.Misc.removeSpinner({
                'wrap': this.$el,
                'direct': false
            });
        }

   });

})(jQuery, this, this.document);

/**
* Class QuestionFormWindow extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.QuestionFormWindow = Backbone.View.extend({
        el: '#modal-form',
        template: _.template( ($('#form-options-question-tpl').html() || '') ),
        templateField: _.template( ($('#type-question-field-tpl').html() || '') ),
        templateOptionsQuestion: _.template( ($('#type-options-question-tpl').html() || '') ),
        templateQuestionMatriz: _.template( ($('#type-question-matriz-tpl').html() || '' ) ),
        templateOptionsQuestionFather: _.template( ($('#options-question-father-tpl').html() || '') ),
        templateActions: _.template( ( $('#actions-question-tpl').html()  || '' ) ),
        templateSelectWithoutFather: _.template( ( $('#slc-type-question-without-father').html() || '' ) ),
        templateSelectFather: _.template( ( $('#slc-type-question-father').html() || '' )),
        events: {
            'submit #form-modal-all': 'onSubmit',
            'click .cancel-action': 'onModalDestroy',
            'click .q-elements-content': 'onRenderTypeQuestion',
            'click .add-option': 'onAddOption',
            'click .add-option-matriz': 'onAddOptionMatriz',
            'change #cor_codigo_pregunta_encuesta': 'onChangeFatherQuestion',
            'change #tipo_pregunta_encuesta': 'onChangeTypeQuestion',
            'ifChecked .padre_check': 'onCheckedFather',
            'ifUnchecked .padre_check': 'onUnCheckedFather',
            'change #tipo_pregunta_matriz': 'onChangeTypeQuestionMatriz'
		},
        parameters: {
            view: {},
            data: {},
            template: '',
            dataFilter: {},
            father: false,
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {
            _.bindAll(this, 'render');
            // extends attributtes
            if( opts !== undefined && _.isObject(opts.parameters) ){
                this.parameters = _.extend({}, this.parameters, opts.parameters );
            }

            //Instance new collection
            this.optionList = new app.OptionsQuestionList();
            this.formQuestionsList = new app.FormQuestionsList();

            // Models

            this.FormQuestionModel = new app.FormQuestionModel();

            // Init attributes
            this.$formModal = this.$('#form-modal-all');

            // Init Attributes
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };

            this.$wrapperOption = this.$('#field-option');

            this.listenTo( this.optionList, "add", this.onOneOption );
            this.listenTo( this.optionList, "reset", this.onAllOptions );
            this.listenTo( this.optionList, 'request', this.loadSpinner );
			this.listenTo( this.optionList, 'sync', this.responseServer);
        },

        /*
        * Render View Element
        */
        render: function() {
            var attributes = this.model.toJSON();
            _.extend(attributes, this.parameters.data, {codigo_version_encuesta: this.parameters.version ? this.parameters.version : this.parameters.data.codigo_version_encuesta});

            // Change modal text and content
            this.$el.find('.modal-title').html('Agregar pregunta');
            this.$el.find('.content-modal').html( this.template(attributes) );
            this.$el.find('#slc_type_question').html(this.templateSelectWithoutFather(attributes));

            this.parameters.data.update ? this.$el.find('.q-elements-content').prop('disabled', false) : this.$el.find('.q-elements-content').prop('disabled', true);

            this.$el.find('#cor_codigo_pregunta_encuesta').prop('disabled', true);
            this.$el.find('#periodo_pregunta_encuesta').prop('disabled', true);
            this.$el.find('#numero_pregunta_encuesta').prop('disabled', true);
            this.$el.find('.padre_check').attr('disabled', true);

            if (attributes.tipo_campo_pregunta == window._tp.typeQuestionField['select']) {
                this.onTypeQuestionEdit(attributes.tipo_campo_pregunta);
            }

            if (attributes.clase_pregunta_encuesta == 2) {
                this.$el.find('#cor_codigo_pregunta_encuesta').prop('disabled', false);

                var optionsQuestionFather = this.$('.options-question-father'), _this = this;

                $.get(window.Misc.urlFull( Route.route('formulario.pregunta.index', {
                    codigo_pregunta_encuesta: attributes.padre,
                    codigo_version_encuesta: this.parameters.version ? this.parameters.version : this.parameters.data.codigo_version_encuesta,
                    codigo_hijo_pregunta: attributes.codigo_pregunta_encuesta,
                    options: true
                }) ) )
                .done(function( data ) {
                    optionsQuestionFather.html( _this.templateOptionsQuestionFather( { options: data } ) );

                    _this.ready();
                });
            }

            this.$el.modal("show").removeAttr('tabindex');
            this.ready();

            // render editor
            ReactDOM.render(React.createElement(SimpleEditor, {
                content: this.model,
                formCreate: this.$formModal,
                nameField: "texto_pregunta_encuesta",
                value: this.model.get('texto_pregunta_encuesta'),
                minHeight: 50,
                column: "col-md-12 col-sm-12 col-xs-12",
                previewHide: true,
                required: true
            }, null), document.getElementById('name-question'));

            ReactDOM.render(React.createElement(SimpleEditor, {
                content: this.model,
                formCreate: this.$formModal,
                nameField: "texto_opcional_pregunta",
                value: this.model.get('texto_opcional_pregunta'),
                minHeight: 50,
                column: "col-md-12 col-sm-12 col-xs-12",
                previewHide: true
            }, null), document.getElementById('name-question-help'));

            if(this.parameters.data['squestion'] || this.model.get('pregunta_padre') ){
                this.$el.find('input[name=numero_pregunta_encuesta]').removeAttr('required');
            }

            if( !_.isUndefined(this.model.id) ){
                this.$el.find('input[name=texto_pregunta_encuesta]').val( this.model.get('texto_pregunta_encuesta') );
                this.$el.find('input[name=texto_opcional_pregunta]').val( this.model.get('texto_opcional_pregunta') );

                this.onTypeQuestion({tipo_pregunta_encuesta: this.model.get('tipo_pregunta_encuesta'), tipo_campo_pregunta: this.model.get('tipo_campo_pregunta'), longitud: this.model.get('longitud_pregunta_encuesta')});
            }

            this.renderElement();

            if(!_.isUndefined(this.model.get('options')) && this.model.get('options').length){
                this.optionList.reset( this.model.get('options') );
            }
            return this;
        },

        /**
        * fires libraries js
        */
        ready: function () {
            // reload plugins
            if(typeof window.initComponent.select2Trigger == 'function' ){
                window.initComponent.select2Trigger();
            }

            if( typeof(window.initComponent.datepickerTrigger) == 'function'){
                window.initComponent.datepickerTrigger();
            }

            if( typeof window.initComponent.icheckTrigger == 'function' ){
                window.initComponent.icheckTrigger();
            }
        },

        // Render Element
        renderElement: function () {
            this.$wrapperOption = this.$('#field-option');
        },

        onChangeTypeQuestionMatriz: function(e) {
            e.preventDefault();

            var content = $(e.currentTarget).val();

            if (content == 2) {
                this.$el.find('#tipo_pregunta_encuesta_matriz').prop('disabled', false);
            } else {
                this.$el.find('#tipo_pregunta_encuesta_matriz').prop('disabled', true);
            }
        },

        // Change option father question
        onChangeFatherQuestion: function (e) {
            e.preventDefault();
            e.stopPropagation();

            var fatherQuestion = $(e.currentTarget).val(),
                _this = this,
                optionsQuestionFather = this.$('.options-question-father');

                $.get(window.Misc.urlFull( Route.route('formulario.pregunta.index', {
                    codigo_pregunta_encuesta: fatherQuestion,
                    codigo_version_encuesta: this.parameters.version,
                    options: true
                }) ) )
                .done(function( data ) {
                    console.log(data);
                    optionsQuestionFather.html( _this.templateOptionsQuestionFather( { options: data } ) );

                    _this.ready();
                });
        },

        onCheckedFather: function(e) {
            e.preventDefault();

            var attributes = this.model.toJSON();
            _.extend(attributes, this.parameters.data);

            this.$el.find('#slc_type_question').html(this.templateSelectFather(attributes));
        },

        onUnCheckedFather: function(e) {
          e.preventDefault();

            var attributes = this.model.toJSON();
            _.extend(attributes, this.parameters.data);

            this.$el.find('#slc_type_question').html(this.templateSelectWithoutFather(attributes));
        },

        // render type question
        onRenderTypeQuestion: function (e) {
            var data = $(e.target).val() ? $(e.target).val().split("_") : '',
                dataNew = [];

            dataNew.tipo_pregunta_encuesta = data[0];
            dataNew.tipo_campo_pregunta = data[1];

            this.onTypeQuestion(dataNew);
        },

        onTypeQuestionEdit: function(type) {
            var typeQuestion = this.$('.type-question-field');

            if (type) {
                typeQuestion.html( this.templateOptionsQuestion( { id: type } ) );
            }
        },

        // Type question
        onTypeQuestion: function (data) {
            var typeQuestion = this.$('.type-question-field');

            if(data.tipo_campo_pregunta){

                if( data.tipo_campo_pregunta == window._tp.typeQuestionField['singleText']){
                    typeQuestion.html( this.templateField( { id: data.tipo_campo_pregunta, longitud_pregunta_encuesta: data.longitud } ) )
                }

                if( data.tipo_campo_pregunta == window._tp.typeQuestionField['longText']){
                    typeQuestion.html( this.templateField( { id: data.tipo_campo_pregunta, longitud_pregunta_encuesta: data.longitud } ) )
                }

                if( data.tipo_campo_pregunta == window._tp.typeQuestionField['select'] ){
                    typeQuestion.html( this.templateOptionsQuestion( { id: data.tipo_campo_pregunta} ) )
                }

                if (data.tipo_campo_pregunta != window._tp.typeQuestionField['singleText'] && data.tipo_campo_pregunta != window._tp.typeQuestionField['longText'] && data.tipo_campo_pregunta != window._tp.typeQuestionField['select']) {
                    typeQuestion.html('');
                }

                if (data.tipo_campo_pregunta ==  window._tp.typeQuestionField['multiple_check'] || data.tipo_campo_pregunta ==  window._tp.typeQuestionField['currency'] || data.tipo_campo_pregunta ==  window._tp.typeQuestionField['single_check']) {
                    typeQuestion.html(this.templateQuestionMatriz( { id: data.tipo_campo_pregunta} ));
                }
            }

            if(!data.tipo_campo_pregunta && data.tipo_pregunta_encuesta){
                if( data.tipo_pregunta_encuesta == window._tp.typeQuestionSurvey['single'] || data.tipo_pregunta_encuesta == window._tp.typeQuestionSurvey['multiple'] ){
                    typeQuestion.html( this.templateOptionsQuestion( { id: data.tipo_pregunta_encuesta} ) )
                } else {
                    typeQuestion.html('');
                }
            }

            if(typeQuestion.find('#tipo_pregunta_encuesta').length){
                $('#tipo_pregunta_encuesta').remove();
            }
        },

        // Travel data for create view of options
        onOneOption: function (option) {
            var view = new app.OptionsQuestionsListView({
                model: option
            });
            this.$('#field-option').append( view.render().el );
        },

        onAddOptionMatriz: function() {
            var listOption = 0,
            data = window.Misc.formToJson(this.$formModal),
            last = _.last(this.optionList.pluck('codigo_opcion_encuesta'));
            _.extend(data, this.parameters.data);
            if(!_.isUndefined(last)){
                listOption = last;
            }

            data.matrizOption = true;
            data.codigo_opcion_encuesta = parseInt(listOption) + 1;
            if(!_.isEmpty(data.texto_opcion_encuesta) && !_.isEmpty(data.tipo_pregunta_matriz)){
                if (data.tipo_pregunta_matriz == 2 && _.isEmpty(data.tipo_pregunta_encuesta_matriz)) {
                    var config = {
                        'text': 'Debe tener el tipo de pregunta de opción',
                        'type': 'alert'
                    };
                    _.extend( this.configAlert, config );
    
                    window.Misc.showAlertBox( this.configAlert );
                } else {
                    if(this.model.id){
                        data.codigo_pregunta_encuesta = this.model.get('codigo_pregunta_encuesta');

                        // New model data
                        this.optionList.create(data, {wait:true, success: function(model, resp, opts){
                            var type = resp.success ? 'success' : 'alert',
                            text = resp.success ?
                            (resp.message !== undefined ? resp.message : '')
                            : resp.errors;

                            if( _.isObject( resp.errors ) ) {
                                var listError = '<ul>';

                                $.each(resp.errors, function(field, item) {
                                    listError += '<li>'+ item[0] +'</li>';
                                });
                                listError += '</ul>';

                                text = listError;
                            }

                            var config = {
                                'text': text,
                                'type': type
                            };
                            _.extend( this.configAlert, config );

                            window.Misc.showAlertBox( this.configAlert );
                        }.bind(this)});
                    } else {
                        this.renderElement();
                        this.optionList.add(data);
                    }

                    // Clear inputs
                    this.resetFields( this.$formModal.find('[name="fields_option_question"]') );

                }
                
            } else {
                var config = {
                    'text': 'Debe tener texto y tipo de opción',
                    'type': 'alert'
                };
                _.extend( this.configAlert, config );

                window.Misc.showAlertBox( this.configAlert );
            }

            console.log(data);
        },

        // Add one to one options
        onAddOption: function () {
            var listOption = 0,
                data = window.Misc.formToJson(this.$formModal),
                last = _.last(this.optionList.pluck('codigo_opcion_encuesta'));
                _.extend(data, this.parameters.data);
            if(!_.isUndefined(last)){
                listOption = last;
            }

            data.codigo_opcion_encuesta = parseInt(listOption) + 1;
            if(!_.isEmpty(data.texto_opcion_encuesta)){
                if(this.model.id){
                    data.codigo_pregunta_encuesta = this.model.get('codigo_pregunta_encuesta');

                    // New model data
                    this.optionList.create(data, {wait:true, success: function(model, resp, opts){
                        var type = resp.success ? 'success' : 'alert',
                        text = resp.success ?
                        (resp.message !== undefined ? resp.message : '')
                        : resp.errors;

                        if( _.isObject( resp.errors ) ) {
                            var listError = '<ul>';

                            $.each(resp.errors, function(field, item) {
                                listError += '<li>'+ item[0] +'</li>';
                            });
                            listError += '</ul>';

                            text = listError;
                        }

                        var config = {
                            'text': text,
                            'type': type
                        };
                        _.extend( this.configAlert, config );

                        window.Misc.showAlertBox( this.configAlert );
                    }.bind(this)});
                }else {
                    this.renderElement();
                    this.optionList.add(data);
                }

                // Clear inputs
                this.resetFields( this.$formModal.find('[name="fields_option_question"]') );
            }else{
                var config = {
                    'text': 'Debe tener texto opción',
                    'type': 'alert'
                };
                _.extend( this.configAlert, config );

                window.Misc.showAlertBox( this.configAlert );
            }
        },

        // Get all options
        onAllOptions: function () {
            this.$wrapperOption.html('');
            this.optionList.forEach( this.onOneOption, this );
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
            console.log('Load');
            window.Misc.setSpinner( this.wrapperOption );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {
            console.log('Response');
            //complete proccess
            window.Misc.removeSpinner({
                'wrap': this.wrapperOption,
                'direct': false
            });
        },

        /**
		* reset form fields
		* @param parentForm Element
		*/
		resetFields: function (parentForm) {
			// reset inputs
            $(':input', parentForm).not(':button, :submit, :reset, :hidden, :checkbox, :radio').val('');

			this.ready();
		},

        /*
        * Submit data
        */
        onSubmit: function (e) {
            e.preventDefault();
            var _this = this,
                data = window.Misc.formToJson( this.$formModal );

            if(this.optionList.length){
                data.options = this.optionList.toJSON();
            }

            data.codigo_grupo_pregunta_encuesta = this.parameters.group;
            data.codigo_encuesta = this.parameters.encuesta;
            data.codigo_version_encuesta = this.parameters.version;
            data.codigo_pagina_encuesta = this.parameters.page;

            _.extend(data, this.parameters.data);
            this.$wrapperQuestions = this.$('.container-questions');
            var dataTipoPregunta = data.tipo_pregunta_encuesta, dataCampoPregunta = data.tipo_campo_pregunta;
            var type_question = $('#tipo_pregunta_encuesta').val(), checked = false;


            $('#opciones_padre:checked').each(function() {
                checked = true;
            });

            if (type_question == 2) {
                if (checked == true) { 
                    if(this.parameters.data.update){
                        data.tipo_pregunta_encuesta = dataTipoPregunta == 0 ? this.model.toJSON().tipo_pregunta_encuesta :  dataTipoPregunta;
                        data.tipo_campo_pregunta = typeof dataCampoPregunta == 'undefined'  ? this.model.toJSON().tipo_campo_pregunta : dataCampoPregunta;
        
                        this.FormQuestionModel.save(data,
                            {wait: true, success: function (model, resp) {
                                
                                var view = new app.FormQuestionItem({
                                    model: model,
                                    collection: _this.formQuestionsList
                                });
        
                                _this.formQuestionsList.reset(model.toJSON());
        
                                window.Misc.removeSpinner({
                                    'wrap': _this.$el,
                                    'direct': false
                                });
        
                                _this.$el.modal().off();
                                _this.$el.modal('hide');
        
                                // response success or error
                                var type = resp.success ? 'success' : 'alert',
                                    text = resp.success ?
                                        (resp.message !== undefined ? resp.message : '...')
                                        : resp.errors;
        
                                if( _.isObject( resp.errors ) ){
        
                                    var listError = '<ul>';
        
                                    $.each(resp.errors, function(field, item) {
                                        listError += '<li>'+ item[0] +'</li>';
                                    });
                                    listError += '</ul>';
        
                                    text = listError;
                                }
        
                                var config = {
                                    'text': text,
                                    'type': type
                                };
                                confCrop =  _.extend({}, _this.configAlert, config);
                                //complete proccess
                                if( resp.success !== undefined ){
                                    if( resp.success ){
        
                                        _this.model.changed;
                                        window.Misc.showAlertBox( confCrop );
                                    }else{
                                        window.Misc.showAlertBox( confCrop );
                                    }
                                }
                            }
                        });
                    }else{
                        this.collection.create(data, {wait: true,
                            success: function (model, resp) {
        
                                // console.log(model);
        
                                var view = new app.FormQuestionItem({
                                    model: model,
                                    className: '',
                                    collection: _this.formQuestionsList
                                });
        
                                _this.formQuestionsList.add(model);
        
                                // complete proccess
                                window.Misc.removeSpinner({
                                    'wrap': _this.$el,
                                    'direct': false
                                });
        
                                _this.$el.modal().off();
                                _this.$el.modal('hide');
        
                                // response success or error
                                var type = resp.success ? 'success' : 'alert',
                                    text = resp.success ?
                                        (resp.message !== undefined ? resp.message : '...')
                                        : resp.errors;
        
                                if( _.isObject( resp.errors ) ){
        
                                    var listError = '<ul>';
        
                                    $.each(resp.errors, function(field, item) {
                                        listError += '<li>'+ item[0] +'</li>';
                                    });
                                    listError += '</ul>';
        
                                    text = listError;
                                }
        
                                var config = {
                                    'text': text,
                                    'type': type
                                }
                                confCrop =  _.extend({}, _this.configAlert, config);
                                //complete proccess
                                if( resp.success !== undefined ){
                                    if( resp.success ){
                                        window.Misc.showAlertBox( confCrop );
                                    }else{
                                        window.Misc.showAlertBox( confCrop );
                                    }
                                }
                            }, error: function() {
                                console.log('Error');
                            }
                        });
                    }
                } else {
                    if (!this.parameters.data.update) {
                        _this.$el.modal().off();
                        _this.$el.modal('hide');

                        var config = {
                            'text': 'Debes seleccionar una opcion para la pregunta',
                        }

                        confCrop =  _.extend({}, _this.configAlert, config);
                        window.Misc.showAlertBox( confCrop );
                    } else {
                        if(this.parameters.data.update){
                            data.tipo_pregunta_encuesta = dataTipoPregunta == 0 ? this.model.toJSON().tipo_pregunta_encuesta :  dataTipoPregunta;
                            data.tipo_campo_pregunta = typeof dataCampoPregunta == 'undefined'  ? this.model.toJSON().tipo_campo_pregunta : dataCampoPregunta;
            
                            this.FormQuestionModel.save(data,
                                {wait: true, success: function (model, resp) {
                                    
                                    var view = new app.FormQuestionItem({
                                        model: model,
                                        collection: _this.formQuestionsList
                                    });
            
                                    _this.formQuestionsList.reset(model.toJSON());
            
                                    window.Misc.removeSpinner({
                                        'wrap': _this.$el,
                                        'direct': false
                                    });
            
                                    _this.$el.modal().off();
                                    _this.$el.modal('hide');
            
                                    // response success or error
                                    var type = resp.success ? 'success' : 'alert',
                                        text = resp.success ?
                                            (resp.message !== undefined ? resp.message : '...')
                                            : resp.errors;
            
                                    if( _.isObject( resp.errors ) ){
            
                                        var listError = '<ul>';
            
                                        $.each(resp.errors, function(field, item) {
                                            listError += '<li>'+ item[0] +'</li>';
                                        });
                                        listError += '</ul>';
            
                                        text = listError;
                                    }
            
                                    var config = {
                                        'text': text,
                                        'type': type
                                    };
                                    confCrop =  _.extend({}, _this.configAlert, config);
                                    //complete proccess
                                    if( resp.success !== undefined ){
                                        if( resp.success ){
            
                                            _this.model.changed;
                                            window.Misc.showAlertBox( confCrop );
                                        }else{
                                            window.Misc.showAlertBox( confCrop );
                                        }
                                    }
                                }
                            });
                        }else{
                            this.collection.create(data, {wait: true,
                                success: function (model, resp) {
            
                                    // console.log(model);
            
                                    var view = new app.FormQuestionItem({
                                        model: model,
                                        className: '',
                                        collection: _this.formQuestionsList
                                    });
            
                                    _this.formQuestionsList.add(model);
            
                                    // complete proccess
                                    window.Misc.removeSpinner({
                                        'wrap': _this.$el,
                                        'direct': false
                                    });
            
                                    _this.$el.modal().off();
                                    _this.$el.modal('hide');
            
                                    // response success or error
                                    var type = resp.success ? 'success' : 'alert',
                                        text = resp.success ?
                                            (resp.message !== undefined ? resp.message : '...')
                                            : resp.errors;
            
                                    if( _.isObject( resp.errors ) ){
            
                                        var listError = '<ul>';
            
                                        $.each(resp.errors, function(field, item) {
                                            listError += '<li>'+ item[0] +'</li>';
                                        });
                                        listError += '</ul>';
            
                                        text = listError;
                                    }
            
                                    var config = {
                                        'text': text,
                                        'type': type
                                    }
                                    confCrop =  _.extend({}, _this.configAlert, config);
                                    //complete proccess
                                    if( resp.success !== undefined ){
                                        if( resp.success ){
                                            window.Misc.showAlertBox( confCrop );
                                        }else{
                                            window.Misc.showAlertBox( confCrop );
                                        }
                                    }
                                }, error: function() {
                                    console.log('Error');
                                }
                            });
                        }
                    }
                }
            } else {
                if(this.parameters.data.update){
                    data.tipo_pregunta_encuesta = dataTipoPregunta == 0 ? this.model.toJSON().tipo_pregunta_encuesta :  dataTipoPregunta;
                    data.tipo_campo_pregunta = typeof dataCampoPregunta == 'undefined'  ? this.model.toJSON().tipo_campo_pregunta : dataCampoPregunta;
    
                    this.FormQuestionModel.save(data,
                        {wait: true, success: function (model, resp) {
                            
                            var view = new app.FormQuestionItem({
                                model: model,
                                collection: _this.formQuestionsList
                            });
    
                            _this.formQuestionsList.reset(model.toJSON());
    
                            window.Misc.removeSpinner({
                                'wrap': _this.$el,
                                'direct': false
                            });
    
                            _this.$el.modal().off();
                            _this.$el.modal('hide');
    
                            // response success or error
                            var type = resp.success ? 'success' : 'alert',
                                text = resp.success ?
                                    (resp.message !== undefined ? resp.message : '...')
                                    : resp.errors;
    
                            if( _.isObject( resp.errors ) ){
    
                                var listError = '<ul>';
    
                                $.each(resp.errors, function(field, item) {
                                    listError += '<li>'+ item[0] +'</li>';
                                });
                                listError += '</ul>';
    
                                text = listError;
                            }
    
                            var config = {
                                'text': text,
                                'type': type
                            };
                            confCrop =  _.extend({}, _this.configAlert, config);
                            //complete proccess
                            if( resp.success !== undefined ){
                                if( resp.success ){
    
                                    _this.model.changed;
                                    window.Misc.showAlertBox( confCrop );
                                }else{
                                    window.Misc.showAlertBox( confCrop );
                                }
                            }
                        }
                    });
                }else{
                    this.collection.create(data, {wait: true,
                        success: function (model, resp) {
    
                            // console.log(model);
    
                            var view = new app.FormQuestionItem({
                                model: model,
                                className: '',
                                collection: _this.formQuestionsList
                            });
    
                            _this.formQuestionsList.add(model);
    
                            // complete proccess
                            window.Misc.removeSpinner({
                                'wrap': _this.$el,
                                'direct': false
                            });
    
                            _this.$el.modal().off();
                            _this.$el.modal('hide');
    
                            // response success or error
                            var type = resp.success ? 'success' : 'alert',
                                text = resp.success ?
                                    (resp.message !== undefined ? resp.message : '...')
                                    : resp.errors;
    
                            if( _.isObject( resp.errors ) ){
    
                                var listError = '<ul>';
    
                                $.each(resp.errors, function(field, item) {
                                    listError += '<li>'+ item[0] +'</li>';
                                });
                                listError += '</ul>';
    
                                text = listError;
                            }
    
                            var config = {
                                'text': text,
                                'type': type
                            }
                            confCrop =  _.extend({}, _this.configAlert, config);
                            //complete proccess
                            if( resp.success !== undefined ){
                                if( resp.success ){
                                    window.Misc.showAlertBox( confCrop );
                                }else{
                                    window.Misc.showAlertBox( confCrop );
                                }
                            }
                        }, error: function() {
                            console.log('Error');
                        }
                    });
                }
            }
        },

        // Destroy modal
        onModalDestroy: function (e){
            this.$el.modal().off();
        },

        onChangeTypeQuestion: function(e) {
            e.preventDefault();

            var value = e.target.value;

            if (value == 1) {
              this.$el.find('.q-elements-content').prop('disabled', false);
              this.$el.find('#cor_codigo_pregunta_encuesta').prop( 'disabled', true );
              this.$el.find('.padre_check').removeAttr('disabled', true);
              this.$el.find('.icheckbox_flat-green').removeClass('disabled');
              this.$el.find('#periodo_pregunta_encuesta').prop('disabled', false);
              this.$el.find('#numero_pregunta_encuesta').prop('disabled', false);
            } else if (value == 2)  {
                this.$el.find('.q-elements-content').prop('disabled', false);
                this.$el.find('#cor_codigo_pregunta_encuesta').prop( "disabled", false );
                this.$el.find('.padre_check').prop('checked', false);
                this.$el.find('.padre_check').attr('disabled', true);
                this.$el.find('.icheckbox_flat-green').addClass('disabled');
                this.$el.find('#periodo_pregunta_encuesta').prop('disabled', false);
                this.$el.find('#numero_pregunta_encuesta').prop('disabled', false);
            } else if (value == 0) {
                this.$el.find('.q-elements-content').prop('disabled', true);
                this.$el.find('#cor_codigo_pregunta_encuesta').prop('disabled', true);
                this.$el.find('#periodo_pregunta_encuesta').prop('disabled', true);
                this.$el.find('#numero_pregunta_encuesta').prop('disabled', true);
                this.$el.find('.padre_check').attr('disabled', true);
            }
        },

   });

})(jQuery, this, this.document);

/**
* Class ComponentSearchUserView  of Backbone
* @author TuProyecto || @dropecamargo
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.ComponentSearchUserView = Backbone.View.extend({

      	el: 'body',
        template: _.template( ($('#form-users-modal-tpl').html() || '') ),
        templateSearchEntity: _.template( ($('#form-users-entity-modal-tpl').html()  || '') ),
        templateSearchPrincipalOrganizer: _.template( ($('#form-users-principal-organizer-modal-tpl').html() || '') ),
        templateSearchEntityInvitation: _.template( ($('#form-users-entity-invitation-modal-tpl').html() || '' ) ),
        templateSearchUserResponsable: _.template( ($('#form-user-responsable-modal-tpl').html() || '' ) ),
		events: {
            'click .btn-search-user': 'search',
            'click .btn-search-entity-user': 'searchEntity',
            'click .btn-clear-entity-user' : 'clearEntity',
            'click .btn-search-principal-organizer-user' : 'searchPrincipalOrganizer',
            'click .btn-clear-principal-organizer-user': 'clearPrincipalOrganizer',
            'click .btn-search-entity-invitation-user' : 'searchEntityInvitation',
            'click .btn-search-user-responsable': 'searchUserResponsable',
            'click .btn-clear-user-responsable' : 'clearUserResponsable',
            'click .btn-clear-entity-invitations-user': 'clearEntityInvitation',
            'click .btn-clear-user': 'clear',
            'click .tp_input-group-addon': 'onModalUserSearch',
            'click .a-search-tercero-component-table': 'setUser',
            'click .a-search-entity-tercero-component-table': 'setUserEntity',
            'click .a-search-principal-organizer-tercero-component-table': 'setPrincipalOrganizer',
            'click .a-search-entity-invitation-tercero-component-table': 'setUserEntityInvitation',
            'click .a-search-user-responsable-tercero-component-table' : 'setUserResponsable',
            'change input.correo_electronico_user': 'emailChanged',
            'click .tp_input-email-search': 'byemailUserSearch',
            'click .tp_input-search_entity' : 'onModalSearchEntity',
            'click .tp_input-search_organizer' : 'onModalSearchPrincipalOrganizer',
            'click .tp_input-search_user_responsable' : 'onModalSearchUserResponsable',
            'click .tp_input-search_entity_invitation': 'onModalSearchEntityInvitation'
		},

        /**
        * Constructor Method
        */
		initialize: function() {
			// Initialize
            this.$modalComponent = this.$('#modal-form-search');
            this.$modalSearchEntity = this.$('#modal-form-entity');
            this.$modalSearchPrincipalOrganizer = this.$('#modal-form-principal-organizer');
            this.$modalSearchEntityInvitation = this.$('#modal-form-entity-invitation');
            this.$modalSearchUserResponsable = this.$('#modal-form-user-responsable');

            //Init Attribute
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };
		},

        onModalSearchUserResponsable: function(e) {
		    e.preventDefault();

            var _this = this;

            this.$modalSearchUserResponsable.find('.modal-title').html( $(e.target).attr('data-title') );
            this.$modalSearchUserResponsable.find('.content-modal').html( this.templateSearchUserResponsable({ }) );

            this.$searchNombreUsuarioResponsable      = this.$('#nombre_usuario_responsable_datatable');
            this.$searchNicknameUsuarioResponsable   = this.$('#nickname_usuario_responsable_datatable');
            this.$searchCityUsuarioResponsable        = this.$('#codigo_ciudad_usuario_responsable_datatable');

            this.$userResponsableSearchTable = this.$('#user-responsable-list-search-table');
            this.$inputContent = this.$("#"+$(e.currentTarget).attr("data-field"));
            this.$inputName = this.$("#"+this.$inputContent.attr("data-name"));

            this.userResponsableSearchTable = this.$userResponsableSearchTable.DataTable({
                dom:"<'row'<'col-sm-5'i><'col-sm-7'p>>" +
                    "<'row'<'col-sm-12'tr>>" +
                    "<'row'<'col-sm-5'i><'col-sm-7'p>>",
                processing: true,
                serverSide: true,
                language: window.Misc.dataTableES(),
                ajax: {
                    url: window.Misc.urlFull( Route.route('usuario.index') ),
                    data: function( data ) {
                        data.nombre_usuario     = _this.$searchNombreUsuarioResponsable.val();
                        data.nickname_usuario   = _this.$searchNicknameUsuarioResponsable.val();
                        data.nombre_ciudad      = _this.$searchCityUsuarioResponsable.val();
                    }
                },
                columns: [
                    { data: 'nombre_usuario',       name: 'nombre_usuario'      },
                    { data: 'nickname_usuario',     name: 'nickname_usuario'    },
                    { data: 'ciudad',               name: 'ciudad'              },
                    { data: 'codigo_usuario',       name: 'codigo_usuario'      },
                ],
                order: [
                    [ 0, 'desc' ]
                ],
                columnDefs: [
                    {
                        targets: 0,
                        className: 'text-capitalize',
                        render: function ( data, type, full, row ) {
                            return '<a href="" title="Ver usuario" style="color:#3FC1A5" class="a-search-user-responsable-tercero-component-table">'+full.nombre_usuario+'</a>';
                        }
                    },
                    {
                        targets : 3 ,
                        visible : false
                    }
                ],
                fnRowCallback: function( row, data ) {
                }
            });

            // Modal show
            this.ready();
            this.$modalSearchUserResponsable.modal('show');
        },

        onModalSearchPrincipalOrganizer: function(e) {
		    e.preventDefault();

		    var _this = this;

            this.$modalSearchPrincipalOrganizer.find('.modal-title').html( $(e.target).attr('data-title') );
            this.$modalSearchPrincipalOrganizer.find('.content-modal').html( this.templateSearchPrincipalOrganizer({ }) );

            this.$searchNombrePrincipalOrganizer      = this.$('#nombre_usuario_principal_organizer_datatable');
            this.$searchNicknamePrincipalOrganizer   = this.$('#nickname_usuario_principal_organizer_datatable');
            this.$searchCityEntityPrincipalOrganizer        = this.$('#codigo_ciudad_principal_organizer_datatable');

            this.$userPrincipalOrganizerListSearchTable = this.$('#user-principal-organizer-list-search-table');
            this.$inputContent = this.$("#"+$(e.currentTarget).attr("data-field"));
            this.$inputName = this.$("#"+this.$inputContent.attr("data-name"));

            this.userPrincipalOrganizerListSearchTable = this.$userPrincipalOrganizerListSearchTable.DataTable({
                dom:"<'row'<'col-sm-5'i><'col-sm-7'p>>" +
                    "<'row'<'col-sm-12'tr>>" +
                    "<'row'<'col-sm-5'i><'col-sm-7'p>>",
                processing: true,
                serverSide: true,
                language: window.Misc.dataTableES(),
                ajax: {
                    url: window.Misc.urlFull( Route.route('evento.organizerev') ),
                    data: function( data ) {
                        data.nombre_usuario     = _this.$searchNombrePrincipalOrganizer.val();
                        data.nickname_usuario   = _this.$searchNicknamePrincipalOrganizer.val();
                        data.nombre_ciudad      = _this.$searchCityEntityPrincipalOrganizer.val();
                        data.tableModal         = true;
                    }
                },
                columns: [
                    { data: 'nombre_usuario',       name: 'nombre_usuario'      },
                    { data: 'nickname_usuario',     name: 'nickname_usuario'    },
                    { data: 'ciudad',               name: 'ciudad'              },
                    { data: 'codigo_usuario',       name: 'codigo_usuario'      },
                ],
                order: [
                    [ 0, 'desc' ]
                ],
                columnDefs: [
                    {
                        targets: 0,
                        className: 'text-capitalize',
                        render: function ( data, type, full, row ) {
                            return '<a href="" title="Ver usuario" style="color:#3FC1A5" class="a-search-principal-organizer-tercero-component-table">'+full.nombre_usuario+'</a>';
                        }
                    },
                    {
                        targets : 3 ,
                        visible : false
                    }
                ],
                fnRowCallback: function( row, data ) {
                }
            });

            // Modal show
            this.ready();
            this.$modalSearchPrincipalOrganizer.modal('show');
        },

        searchPrincipalOrganizer: function(e) {
		  e.preventDefault();

		  this.userPrincipalOrganizerListSearchTable.ajax.reload();
        },

        clearPrincipalOrganizer: function(e) {
		  e.preventDefault(e);

		  this.$searchNombrePrincipalOrganizer.val('');
		  this.$searchNicknamePrincipalOrganizer.val('');
		  this.$searchCityEntityPrincipalOrganizer.select2('val', '');

		  this.userPrincipalOrganizerListSearchTable.ajax.reload();
        },

        clearUserResponsable: function(e) {
		  e.preventDefault(e);

            this.$searchNombreUsuarioResponsable.val('');
            this.$searchNicknameUsuarioResponsable.val('');
            this.$searchCityUsuarioResponsable.select2('val', '');

            this.userResponsableSearchTable.ajax.reload();
        },

        setPrincipalOrganizer: function(e) {
		    e.preventDefault();

            var data = this.userPrincipalOrganizerListSearchTable.row( $(e.currentTarget).parents('tr') ).data();

            this.$inputContent.val( data.nombre_usuario );
            this.$inputName.val( data.codigo_usuario );

            this.$modalSearchPrincipalOrganizer.modal('hide');
        },

        onModalSearchEntityInvitation: function(e) {
		  e.preventDefault();

            var _this = this;

            // Render template
            this.$modalSearchEntityInvitation.find('.modal-title').html( $(e.target).attr('data-title') );
            this.$modalSearchEntityInvitation.find('.content-modal').html( this.templateSearchEntityInvitation({ }) );

            // References
            this.$searchNombreEntityInvitation      = this.$('#nombre_usuario_entity_invitation_datatable');
            this.$searchNicknameEntityInvitation   = this.$('#nickname_usuario_entity_invitation_datatable');
            this.$searchCityEntityInvitation        = this.$('#codigo_ciudad_entity_invitation_datatable');
            this.$searchIdentificationUserInvitation = this.$('#codigo_identification_invitation_datatable');

            this.$userEntityInvitationListSearchTable = this.$('#user-entity-invitation-list-search-table');
            this.$inputContent = this.$("#"+$(e.currentTarget).attr("data-field"));
            this.$inputName = this.$("#"+this.$inputContent.attr("data-name"));

            this.userEntityInvitationListSearchTable = this.$userEntityInvitationListSearchTable.DataTable({
                dom:"<'row'<'col-sm-5'i><'col-sm-7'p>>" +
                    "<'row'<'col-sm-12'tr>>" +
                    "<'row'<'col-sm-5'i><'col-sm-7'p>>",
                processing: true,
                serverSide: true,
                language: window.Misc.dataTableES(),
                ajax: {
                    url: window.Misc.urlFull( Route.route('usuario.index') ),
                    data: function( data ) {
                        data.nombre_usuario     = _this.$searchNombreEntityInvitation.val();
                        data.nickname_usuario   = _this.$searchNicknameEntityInvitation.val();
                        data.nombre_ciudad      = _this.$searchCityEntityInvitation.val();
                        data.identificacion_usuario = _this.$searchIdentificationUserInvitation.val();
                    }
                },
                columns: [
                    { data: 'nombre_usuario',       name: 'nombre_usuario'      },
                    { data: 'nickname_usuario',     name: 'nickname_usuario'    },
                    { data: 'ciudad',               name: 'ciudad'              },
                    { data: 'codigo_usuario',       name: 'codigo_usuario'      },
                ],
                order: [
                    [ 0, 'desc' ]
                ],
                columnDefs: [
                    {
                        targets: 0,
                        className: 'text-capitalize',
                        render: function ( data, type, full, row ) {
                            return '<a href="" title="Ver usuario" style="color:#3FC1A5" class="a-search-entity-invitation-tercero-component-table">'+full.nombre_usuario+'</a>';
                        }
                    },
                    {
                        targets : 3 ,
                        visible : false
                    }
                ],
                fnRowCallback: function( row, data ) {
                }
            });

            // Modal show
            this.ready();
            this.$modalSearchEntityInvitation.modal('show');

        },

        onModalSearchEntity: function(e) {
            e.preventDefault();
            var _this = this;

            // Render template
            this.$modalSearchEntity.find('.modal-title').html( $(e.target).attr('data-title') );
            this.$modalSearchEntity.find('.content-modal').html( this.templateSearchEntity({ }) );


            // References
            this.$searchNombreEntity      = this.$('#nombre_usuario_entity_datatable');
            this.$searchNicknameEntity   = this.$('#nickname_usuario_entity_datatable');
            this.$searchCityEntity        = this.$('#codigo_ciudad_entity_datatable');

            this.$userEntityListSearchTable = this.$('#user-entity-list-search-table');
            this.$inputContent = this.$("#"+$(e.currentTarget).attr("data-field"));
            this.$inputName = this.$("#"+this.$inputContent.attr("data-name"));

            this.userEntityListSearchTable = this.$userEntityListSearchTable.DataTable({
                dom:"<'row'<'col-sm-5'i><'col-sm-7'p>>" +
                    "<'row'<'col-sm-12'tr>>" +
                    "<'row'<'col-sm-5'i><'col-sm-7'p>>",
                processing: true,
                serverSide: true,
                language: window.Misc.dataTableES(),
                ajax: {
                    url: window.Misc.urlFull( Route.route('usuario.searchEntities') ),
                    data: function( data ) {
                        data.nombre_usuario     = _this.$searchNombreEntity.val();
                        data.nickname_usuario   = _this.$searchNicknameEntity.val();
                        data.nombre_ciudad      = _this.$searchCityEntity.val();
                    }
                },
                columns: [
                    { data: 'nombre_usuario',       name: 'nombre_usuario'      },
                    { data: 'nickname_usuario',     name: 'nickname_usuario'    },
                    { data: 'ciudad',               name: 'ciudad'              },
                    { data: 'codigo_usuario',       name: 'codigo_usuario'      },
                ],
                order: [
                    [ 0, 'desc' ]
                ],
                columnDefs: [
                    {
                        targets: 0,
                        className: 'text-capitalize',
                        render: function ( data, type, full, row ) {
                            return '<a href="" title="Ver usuario" style="color:#3FC1A5" class="a-search-entity-tercero-component-table">'+full.nombre_usuario+'</a>';
                        }
                    },
                    {
                        targets : 3 ,
                        visible : false
                    }
                ],
                fnRowCallback: function( row, data ) {
                }
            });

            // Modal show
            this.ready();
            this.$modalSearchEntity.modal('show');
        },

		onModalUserSearch: function(e) {
            e.preventDefault();
            var _this = this;

            // Render template
            this.$modalComponent.find('.modal-title').html( $(e.target).attr('data-title') );
            this.$modalComponent.find('.content-modal').html( this.template({ }) );

            // References
            this.$searchNombre      = this.$('#nombre_usuario_datatable');
            this.$searchNickname    = this.$('#nickname_usuario_datatable');
            this.$searchEmail       = this.$('#correo_electronico_datatable');
            this.$searchCity        = this.$('#codigo_ciudad_datatable');

            this.$userListSearchTable = this.$('#user-list-search-table');
			this.$inputContent = this.$("#"+$(e.currentTarget).attr("data-field"));
            this.$inputName = this.$("#"+this.$inputContent.attr("data-name"));
            this.role = this.$inputContent.attr("data-role");

            this.userListSearchTable = this.$userListSearchTable.DataTable({
                dom:"<'row'<'col-sm-5'i><'col-sm-7'p>>" +
                "<'row'<'col-sm-12'tr>>" +
                "<'row'<'col-sm-5'i><'col-sm-7'p>>",
                processing: true,
                serverSide: true,
                language: window.Misc.dataTableES(),
                ajax: {
                    url: window.Misc.urlFull( Route.route('usuario.search') ),
                    data: function( data ) {
                        data.nombre_usuario     = _this.$searchNombre.val();
                        data.nickname_usuario   = _this.$searchNickname.val();
                        data.correo_electronico = _this.$searchEmail.val();
                        data.nombre_ciudad      = _this.$searchCity.val();
                        data.role = _this.role;
                    }
                },
                columns: [
                    { data: 'nombre_usuario',       name: 'nombre_usuario'      },
                    { data: 'nickname_usuario',     name: 'nickname_usuario'    },
                    { data: 'correo_electronico',   name: 'correo_electronico'  },
                    { data: 'ciudad',               name: 'ciudad'              },
                ],
                order: [
                    [ 0, 'desc' ]
                ],
                columnDefs: [
                    {
                        targets: 0,
                        className: 'text-capitalize',
                        render: function ( data, type, full, row ) {
                            return '<a href="" title="Ver usuario" style="color:#3FC1A5" class="a-search-tercero-component-table">'+full.nombre_usuario+'</a>';
                        }
                    }
                ],
                fnRowCallback: function( row, data ) {
                }
            });

            // Modal show
            this.ready();
			this.$modalComponent.modal('show');
		},

        setUserEntity: function(e) {
            e.preventDefault();
            var data = this.userEntityListSearchTable.row( $(e.currentTarget).parents('tr') ).data();

            this.$inputContent.val( data.nombre_usuario );
            this.$inputName.val( data.codigo_usuario );

            this.$modalSearchEntity.modal('hide');
        },

        setUserEntityInvitation: function(e) {
		  e.preventDefault();

            var data = this.userEntityInvitationListSearchTable.row( $(e.currentTarget).parents('tr') ).data();

            this.$inputContent.val( data.nombre_usuario );
            this.$inputName.val( data.codigo_usuario );

            this.$modalSearchEntityInvitation.modal('hide');
        },

        setUserResponsable: function(e) {
		    e.preventDefault();

            var data = this.userResponsableSearchTable.row( $(e.currentTarget).parents('tr') ).data();

            this.$inputContent.val( data.nombre_usuario );
            this.$inputName.val( data.codigo_usuario );

            this.$modalSearchUserResponsable.modal('hide');
        },

		setUser: function(e) {
			e.preventDefault();

	        var data = this.userListSearchTable.row( $(e.currentTarget).parents('tr') ).data();

			this.$inputContent.val( data.correo_electronico );
			this.$inputName.val( data.nombre_usuario );

			this.$modalComponent.modal('hide');
		},

		search: function(e) {
			e.preventDefault();

		    this.userListSearchTable.ajax.reload();
		},

        searchEntity: function(e) {
		    e.preventDefault(e);

		    this.userEntityListSearchTable.ajax.reload();
        },

        searchEntityInvitation: function(e) {
		  e.preventDefault();

		  this.userEntityInvitationListSearchTable.ajax.reload();
        },

        searchUserResponsable: function(e) {
		    e.preventDefault();

		    this.userResponsableSearchTable.ajax.reload();
        },


        clearEntity: function(e) {
            e.preventDefault();

            this.$searchNombreEntity.val('');
            this.$searchNicknameEntity.val('');
            this.$searchCityEntity.select2('val', '');

            this.userEntityListSearchTable.ajax.reload();
        },

        clearEntityInvitation: function(e) {
		    e.preventDefault();

            this.$searchNombreEntityInvitation.val('');
            this.$searchNicknameEntityInvitation.val('');
            this.$searchCityEntityInvitation.select2('val', '');
            this.$searchIdentificationUserInvitation.val('');

            this.userEntityInvitationListSearchTable.ajax.reload();
        },

		clear: function(e) {
			e.preventDefault();

            this.$searchNombre.val('');
            this.$searchEmail.val('');
            this.$searchNickname.val('');
            this.$searchCity.select2('val', '');

            this.userListSearchTable.ajax.reload();
		},

		emailChanged: function(e) {
            var _this = this;

            this.$inputContent = $(e.currentTarget);
            this.$inputName = this.$("#"+$(e.currentTarget).attr("data-name"));
            this.$wraperConten = this.$("#users-search-toggle");

            var userSearch = this.$inputContent.val(),
                role = $(e.currentTarget).attr("data-role");

            // Before eval clear data
            this.$inputName.val('');

            if(!_.isUndefined(userSearch) && !_.isNull(userSearch) && userSearch != '') {
                // Get user
                $.ajax({
                    url: window.Misc.urlFull(Route.route('usuario.valid.email')),
                    type: 'GET',
                    data: { email: userSearch, role: role },
                    beforeSend: function() {
                        _this.$inputName.val('');
                        window.Misc.setSpinner( _this.$wraperConten );
                    }
                })
                    .done(function(resp) {

                        window.Misc.removeSpinner({
                            'wrap': this.$wraperConten,
                            'direct': false
                        });

                        // response success or error
                        var type = resp.success ? 'success' : 'alert',
                            text = resp.success ? (resp.message !== undefined ? resp.message : '...') : resp.errors;

                        if( _.isObject( resp.errors ) ){

                            var listError = '<ul>';

                            $.each(resp.errors, function(field, item) {
                                listError += '<li>'+ item[0] +'</li>';
                            });
                            listError += '</ul>';

                            text = listError;
                        }

                        var config = {
                            'text': text,
                            'type': type
                        }
                        _.extend(_this.configAlert, config);

                        if(resp.success) {

                            console.log(resp);
                            if(!_.isUndefined(resp.labelname+' '+resp.labellastname) && !_.isNull(resp.labelname+' '+resp.labellastname)){
                                _this.$inputName.val(resp.labelname+' '+resp.labellastname);
                            }
                        }else {
                            window.Misc.showAlertBox( _this.configAlert );
                            _this.$inputContent.val('');
                        }
                    });
            }
        },

        byemailUserSearch: function(e) {
            var _this = this;

            this.$inputContent =this.$("#correo_electronico_filter_data");
            this.$inputName = this.$('#nombre_usuario_filter_data');
            this.$wraperConten = this.$("#users-search-toggle");

            var userSearch = this.$inputContent.val(),
                role = $(e.currentTarget).attr("data-role");

            // Before eval clear data
            this.$inputName.val('');

            if(!_.isUndefined(userSearch) && !_.isNull(userSearch) && userSearch != '') {
                // Get user
                $.ajax({
                    url: window.Misc.urlFull(Route.route('usuario.valid.email')),
                    type: 'GET',
                    data: { email: userSearch, role: '' },
                    beforeSend: function() {
                        _this.$inputName.val('');
                        window.Misc.setSpinner( _this.$wraperConten );
                    }
                })
                    .done(function(resp) {

                        window.Misc.removeSpinner({
                            'wrap': this.$wraperConten,
                            'direct': false
                        });

                        // response success or error
                        var type = resp.success ? 'success' : 'alert',
                            text = resp.success ? (resp.message !== undefined ? resp.message : '...') : resp.errors;

                        if( _.isObject( resp.errors ) ){

                            var listError = '<ul>';

                            $.each(resp.errors, function(field, item) {
                                listError += '<li>'+ item[0] +'</li>';
                            });
                            listError += '</ul>';

                            text = listError;
                        }

                        var config = {
                            'text': text,
                            'type': type
                        }
                        _.extend(_this.configAlert, config);

                        if(resp.success) {

                            console.log(resp);
                            if(!_.isUndefined(resp.labelname+' '+resp.labellastname) && !_.isNull(resp.labelname+' '+resp.labellastname)){
                                _this.$inputName.val(resp.labelname+' '+resp.labellastname);
                            }
                        }else {
                            window.Misc.showAlertBox( _this.configAlert );
                            _this.$inputContent.val('');
                        }
                    });
            }
        },

        /**
        * fires libraries js
        */
        ready: function () {
            // to fire plugins
            if(typeof window.initComponent.select2Trigger == 'function' )
                window.initComponent.select2Trigger();
        }
    });


})(jQuery, this, this.document);

/**
* Class SocialSeoView extends of Backbone View
* @author TuProyecto || Desarrollador : @dropecamargo
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.SocialSeoView = Backbone.View.extend({
		template: _.template( ($('#seo-social-tpl').html() || '') ),
        events: {
            'submit #form-social-seo': 'addSocialSeo'
        },        
        parameters: {
			data: {},
			social: '',
            fieldimage: null
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {			
            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) ){
                this.parameters = $.extend({}, this.parameters, opts.parameters);
			}
			
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
			};
		},
		
		/*
        * Render View Element
        */
	    render: function() {
			var attributes = this.parameters.data;
			attributes.social = this.parameters.social;

			this.$el.html( this.template(attributes) );

			this.$wrapperImgToCrop = this.$('#wrap-uploader-tocrop');
			   
			setTimeout(function(){
                this.setImgUploaderCrop();
            }.bind(this), 200);
		},

        /*
         * Add course seo
        */
	   	addSocialSeo: function (e) {
            e.preventDefault();

            var data = window.Misc.formToJson( e.target );
            data.seo = true;

            this.model.save( data, {patch: true, wait: true} );
        },

        // ===============================================================
		//              start of image uploader crop facebook
		// ===============================================================

		/**
		* set image uploader crop
		*/
		setImgUploaderCrop: function () {            
			var _this = this;

			this.$wrapperImgToCrop.imageUploaderCrop({
                formCrop: this.$('#form-social-seo'),
                imgCrop: this.$('#img-social-seo-tocrop'),
                previewImg: this.$('#social-seo-preview-tocrop'),
                uploaderImg: this.$('#uploader-social-seo-image'),
				templateImgUploader: 'qq-img-uploader-crop-template',
                btnToCrop: this.$('#btn-to-crop-social-seo'),
				configImg: {
					maxWidthImg : 780 * 4,
					maxHeightImg : 520 * 4,
					minWidthImg : 780,
					minHeightImg : 520
				},
				uploadding: {
					inputName: 'file',
					endpoint: document.url + Route.route('file.temp'),
					customHeaders: {
						'X-CSRF-TOKEN': $('meta[name="csrf-token"]').attr('content'),
						'X-XSRF-TOKEN': window.Misc.getCsrf().getCookie('XSRF-TOKEN')
					},
					params: {
						'_token': $('meta[name="csrf-token"]').attr('content')
					}
				},
                messages: window._tp.messages,
				cropping: {
					endpoint: document.url + Route.route('file.crop'),
					params: {}
				},
				extraDropzones: [this.$('#image-crop-social-seo')],
				// Events handlers
				callbacks: {
					onLoadImg: function ($uploaderImg, id, name) {

						window.Misc.setSpinner( $uploaderImg );
					},
					onCompleteLoad: function ($uploaderImg, id, name, res) {
						$uploaderImg.find('.qq-uploader').css( {'border': 'none'} );

						window.Misc.removeSpinner({
							'wrap': $uploaderImg,
							'direct': false
						});

                        if(res.success){
                            window.Misc.showAlertBox({
                                text: 'La imagen ha sido cargada correctamente, por favor recortela antes de enviar el formulario!!',
                                type: 'info'
                            });
                        }
					},
					onCropping: function (jcrop_img) {
						window.Misc.setSpinner( this.$element.find('.iuc__content-image-to-crop') );
					},
					onCropComplete: function (jcrop_img, resp, jqXHR) {
						// response success or error
						var confCrop = {},
							type = resp.success ? 'success' : 'alert',
							text = resp.success ?
								(resp.message !== undefined ? resp.message : '')
								: resp.errors;

						if( _.isObject( resp.errors ) ){

							var listError = '<ul>';

							$.each(resp.errors, function(field, item) {
								 listError += '<li>'+ item[0] +'</li>';
							});
							listError += '</ul>';

							text = listError;
						}

						var conf = {
							wrapper: this.$element.find('.iuc__content-image-to-crop'),
							text: text,
							type: type
						};
						confCrop = $.extend({}, _this.configAlert, conf);

						if( resp.success !== undefined ) {
							if( resp.success ){
								_this.model.set(_this.parameters.fieldimage, resp.file_path);
                                _this.$('[name="'+_this.parameters.fieldimage+'"]').val(resp.file_path);
                                window.Misc.showAlertBox( confCrop );
							}else{
								window.Misc.showAlertBox( confCrop );
							}
						}

						window.Misc.removeSpinner({
							'wrap': this.$element.find('.iuc__content-image-to-crop'),
							'direct': false
						});
					},
					onCropError: function (jcrop_img, jqXHR, error) {
						var confCrop = {},
							conf = {
								wrapper: this.$element.find('.iuc__content-image-to-crop'),
								text: 'La imagen no puede ser ajustada.',
								type: 'alert',
								close: true
							};

						confCrop = $.extend({}, _this.configAlert, conf);

						window.Misc.removeSpinner({
							'wrap': this.$element.find('.iuc__content-image-to-crop'),
							'direct': false
						});
						window.Misc.showAlertBox( confCrop );
					}
				},
                showMessage: function (message) {
                    return window.Misc.alertDialog({
                        text: message
                    });
				},
				showConfirm: function (message) {
					var promise = new qq.Promise();

                    window.Misc.confirmDialog({
                        text: message,
                        onConfirm: function (notice, result) {
                            return promise.success(result);
                        },
                        onCancel: function () {
                            return promise.failure();
                        }
                    });
					return promise;
				},
				showPrompt: function (message, defaultValue) {
					var promise = new qq.Promise();

                    window.Misc.promptDialog({
                        text: message,
                        prompt_default: defaultValue,
                        onConfirm: function (notice, val) {
                            return promise.success(val);
                        },
                        onCancel: function () {
                            return promise.failure('');
                        }
                    });
					return promise;
				}
			});
		}
   });

})(jQuery, this, this.document);
/**
* Class WysiwygView extends of Backbone View
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.WysiwygView = Backbone.View.extend({
        template: _.template( ($('#bootstrap-wysiwyg-tpl').html() || '') ),
        events: {
            // 
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {

            if ( opts !== undefined && _.isObject(opts.parameters) ) {
                this.parameters = $.extend({},this.parameters, opts.parameters);
            };

            // Render
            this.render();
        },

        /*
        * Render View Element
        */
        render: function() {

            var attributes = {},
            _this = this;
            this.$el.html( this.template(attributes) );

            return this;
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function ( target, xhr, opts ) {
            window.Misc.setSpinner( this.$el );
        }
    });    

})(jQuery, this, this.document);

/**
* Class ArticleCreateEditView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.ArticleCreateEditView = Backbone.View.extend({
        el: '#articles-content',
        events: {
            'submit #form-article': 'addArticle',
            'click #twitter-tab': 'onRenderViewTabTwitter',
            'click #facebook-tab': 'onRenderViewTabFacebook'
        },
        parameters: {
            codigo_contenido: null
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {
            _.bindAll(this, 'beforeRender', 'render', 'afterRender');

            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) )
                this.parameters = $.extend({}, this.parameters, opts.parameters);

            //Init Attribute
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };

            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });

            // Events Listener
            this.listenTo( this.model, 'request', this.loadSpinner );
            this.listenTo( this.model, 'sync', this.responseServer );

            // Events listener custom
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );
        },

        /*
        * Render View Element
        */
        render: function() {

            // Initialize attributes
            this.$formCreate = this.$('#form-article');
            this.$wrapperImgToCrop = this.$('#wrap-article-uploader-tocrop');

            if(this.model.id){
                this.referenceViews();
            }
        },

        /**
        * Fires before of run render function
        */
        beforeRender: function () {
            //
        },

        /**
        * Fires before of run render function
        */
        afterRender: function () {

            this.ready();

            // render uploader and cropper of image
            this.setImgUploaderCrop();
        },

        /**
        * fires libraries js
        */
        ready: function () {
            var _this = this;

            // input mask
            this.$(":input").inputmask();
        },

        /**
        * reference to views
        */
        referenceViews: function () {
            if( this.$('#section-channel-content').length > 0 ){
                // Render multiselect channel content
                this.channelContentView = new app.ChannelContentView({
                    el: this.$('#section-channel-content'),
                    parameters:{
                        id_contenido: this.model.get('codigo_contenido'),
                        tipo_contenido: window._tp.getModule['blog']
                    }
                });
            }

            if(this.model.id){
                this.articleSeoView = new app.ArticleSeoView({
                    model: this.model
                });
                this.articleSeoView.render();
            }
        },

        /**
        * Render view tap facebook
        */
        onRenderViewTabFacebook: function () {
            // Tab facebook
            if ( this.socialSeoView instanceof Backbone.View ){
                this.socialSeoView.stopListening();
                this.socialSeoView.undelegateEvents();
            }

            this.socialSeoView = new app.SocialSeoView({
                el: '#tab_facebook',
                model: this.model,
                parameters: {
                    social: 'facebook',
                    fieldimage: 'imagen_facebook',
                    data: {
                        nombre: this.model.get('nombre_facebook'),
                        imagen: this.model.get('imagen_facebook'),
                        descripcion: this.model.get('descripcion_facebook')
                    }
                }
            });
            this.socialSeoView.render();
        },

        /**
        * Render view tap twitter
        */
        onRenderViewTabTwitter: function () {
            if ( this.socialSeoView instanceof Backbone.View ){
                this.socialSeoView.stopListening();
                this.socialSeoView.undelegateEvents();
            }

            // Tab twitter
            this.socialSeoView = new app.SocialSeoView({
                el: '#tab_twitter',
                model: this.model,
                parameters: {
                    social: 'twitter',
                    fieldimage: 'imagen_twitter',
                    data: {
                        nombre: this.model.get('nombre_twitter'),
                        imagen: this.model.get('imagen_twitter'),
                        descripcion: this.model.get('descripcion_twitter')
                    }
                }
            });
            this.socialSeoView.render();
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
            window.Misc.setSpinner( this.$el );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {

            window.Misc.removeSpinner({
                wrap: this.$el,
                direct: false
            });

            // response success or error
            var type = resp.success ? 'success' : 'alert',
                text = resp.success ?
                        (resp.message !== undefined ? resp.message : '...')
                            : resp.errors;

            if( _.isObject( resp.errors ) ) {

                var listError = '<ul>';

                $.each(resp.errors, function(field, item) {
                     listError += '<li>'+ item[0] +'</li>';
                });
                listError += '</ul>';

                text = listError;
            }

            var conf = {
                'text': text,
                'type': type
            };
            _.extend(this.configAlert, conf);

            //complete proccess
            if( resp.success !== undefined ) {
                if( resp.success ){
                    window.Misc.showAlertBox(this.configAlert);

                    if(resp.redirect){
                        window.Misc.redirect( app.AppRouter.navigate( Route.route('contenido.edit', {contenido: this.model.get('codigo_contenido')}) ) );
                    }
                }else {
                    window.Misc.showAlertBox(this.configAlert);
                }
            }
        },

        /*
         * Add article
        */
        addArticle: function (e) {
            e.preventDefault();

            var data = window.Misc.formToJson( e.target )
            this.model.save( data, {patch: true, wait: true} );
        },

        // ===============================================================
		//              start of image uploader crop
		// ===============================================================

		/**
		* set image uploader crop
		*/
		setImgUploaderCrop: function () {

			var _this = this;

			this.$wrapperImgToCrop.imageUploaderCrop({
				formCrop: this.$('#form-article'),
				imgCrop: this.$('#img-article-tocrop'),
				previewImg: this.$('#article-preview-tocrop'),
				uploaderImg: this.$('#uploader-article-image'),
				templateImgUploader: 'qq-img-uploader-crop-template',
                btnToCrop: this.$('#btn-to-crop'),
				configImg: {
					maxWidthImg : 780 * 4,
					maxHeightImg : 520 * 4,
					minWidthImg : 780,
					minHeightImg : 520
				},
				uploadding: {
					inputName: 'file',
					endpoint: document.url + Route.route('file.temp'),
					customHeaders: {
						'X-CSRF-TOKEN': $('meta[name="csrf-token"]').attr('content'),
						'X-XSRF-TOKEN': window.Misc.getCsrf().getCookie('XSRF-TOKEN')
					},
					params: {
						'_token': $('meta[name="csrf-token"]').attr('content')
					}
				},
                messages: window._tp.messages,
				cropping: {
					endpoint: document.url + Route.route('file.crop'),
					params: {}
				},
				extraDropzones: [this.$('#image-crop-article')],
				// Events handlers
				callbacks: {
					onLoadImg: function ($uploaderImg, id, name) {

						window.Misc.setSpinner( $uploaderImg );
					},
					onCompleteLoad: function ($uploaderImg, id, name, res) {
						$uploaderImg.find('.qq-uploader').css( {'border': 'none'} );

						window.Misc.removeSpinner({
							'wrap': $uploaderImg,
							'direct': false
						});

                        if(res.success){
                            window.Misc.showAlertBox({
                                text: 'La imagen ha sido cargada correctamente, por favor recortela antes de enviar el formulario!!',
                                type: 'info'
                            });
                        }
					},
					onCropping: function (jcrop_img) {
						window.Misc.setSpinner( this.$element.find('.iuc__content-image-to-crop') );
					},
					onCropComplete: function (jcrop_img, resp, jqXHR) {
						// response success or error
						var confCrop = {},
							type = resp.success ? 'success' : 'alert',
							text = resp.success ?
								(resp.message !== undefined ? resp.message : '')
								: resp.errors;

						if( _.isObject( resp.errors ) ){

							var listError = '<ul>';

							$.each(resp.errors, function(field, item) {
								 listError += '<li>'+ item[0] +'</li>';
							});
							listError += '</ul>';

							text = listError;
						}

						var conf = {
							wrapper: this.$element.find('.iuc__content-image-to-crop'),
							text: text,
							type: type
						};
						confCrop = $.extend({}, _this.configAlert, conf);

						if( resp.success !== undefined ) {
							if( resp.success ){
								_this.model.set('imagen_contenido', resp.file_path);
                                _this.$('[name="imagen_contenido"]').val(resp.file_path);
                                window.Misc.showAlertBox( confCrop );
							}else{
								window.Misc.showAlertBox( confCrop );
							}
						}

						window.Misc.removeSpinner({
							'wrap': this.$element.find('.iuc__content-image-to-crop'),
							'direct': false
						});
					},
					onCropError: function (jcrop_img, jqXHR, error) {
						var confCrop = {},
							conf = {
								wrapper: this.$element.find('.iuc__content-image-to-crop'),
								text: 'La imagen no puede ser ajustada.',
								type: 'alert',
								close: true
							};

						confCrop = $.extend({}, _this.configAlert, conf);

						window.Misc.removeSpinner({
							'wrap': this.$element.find('.iuc__content-image-to-crop'),
							'direct': false
						});
						window.Misc.showAlertBox( confCrop );
					}
				},
                showMessage: function (message) {
                    return window.Misc.alertDialog({
                        text: message
                    });
				},
				showConfirm: function (message) {
					var promise = new qq.Promise();

                    window.Misc.confirmDialog({
                        text: message,
                        onConfirm: function (notice, result) {
                            return promise.success(result);
                        },
                        onCancel: function () {
                            return promise.failure();
                        }
                    });
					return promise;
				},
				showPrompt: function (message, defaultValue) {
					var promise = new qq.Promise();

                    window.Misc.promptDialog({
                        text: message,
                        prompt_default: defaultValue,
                        onConfirm: function (notice, val) {
                            return promise.success(val);
                        },
                        onCancel: function () {
                            return promise.failure('');
                        }
                    });
					return promise;
				}
			});
		}
   });

})(jQuery, this, this.document);

/**
* Class ArticleDetailView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.ArticleDetailView = Backbone.View.extend({
        el: '#articles-content',
        events: {
            'submit #form-article': 'addArticle'
        },
        parameters: {
            codigo_contenido: null
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {
            _.bindAll(this, 'beforeRender', 'render', 'afterRender');

            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) )
                this.parameters = $.extend({}, this.parameters, opts.parameters);

            //Init Attribute
            // this.voucherList = new app.PurchasesList();

            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });

            // Events Listener
            this.listenTo( this.model, 'change', this.render );
            this.listenTo( this.model, 'sync', this.responseServer );

            // Events listener custom
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );
        },

        /*
        * Render View Element
        */
        render: function() {

            // Initialize attributes
            this.referenceViews();
        },

        /**
        * Fires before of run render function
        */
        beforeRender: function () {
            //
        },

        /**
        * Fires before of run render function
        */
        afterRender: function () {

            this.ready();
        },

        /**
        * fires libraries js
        */
        ready: function () {
            var _this = this;

            // input mask
            this.$(":input").inputmask();
        },

        /**
        * reference to views
        */
        referenceViews: function () {
            //
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
            window.Misc.setSpinner( this.$el );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {

            window.Misc.removeSpinner({
                'wrap': this.$el,
                'direct': true
            });
        },

        addArticle: function (e) {
            e.preventDefault();

            var data = window.Misc.formToJson( e.target )
            data.codigo_contenido = this.model.get('codigo_contenido');
            this.model.save( data, {patch: true, wait: true} );
        }
   });

})(jQuery, this, this.document);

/**
* Class ArticleItemView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.ArticleItemView = Backbone.View.extend({
        tagName: 'li',
        className: 'article-list',
        template: _.template( ($('#content-list-tpl').html() || '') ),
        templateConfirm: _.template( ($('#confirm-content-confirm-tpl').html() || '') ),
        events: {
            'click .btn-back': 'onModalConfirm',
            'click .btn-active': 'onModalConfirm',
            'click .btn-approve': 'onModalConfirm',
            'click .btn-inactive': 'onModalConfirm'
        },
        parameters: {
            dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize: function (opts) {
            // extends parameters
            if( opts !== undefined && _.isObject(opts.parameters) ) {

                this.parameters = _.extend({}, this.parameters, opts.parameters);
            }

            // Events Listener
			this.listenTo( this.model, "change", this.render );
        },

        /*
        * Render View Element
        */
        render: function () {
            var attributes = this.model.toJSON();
            this.$el.html( this.template(attributes) );

            return this;
        },

        // Modal confirm
        onModalConfirm: function (e) {
            e.preventDefault();

            var _this = this,
                action = $(e.target).attr('data-value'),
                article_name = $(e.target).attr('data-name'),
                data = {
                    'change_state': true,
                    'action': action
                };

            if( this.acceptConfirm instanceof Backbone.View ) {
                this.acceptConfirm.stopListening();
                this.acceptConfirm.undelegateEvents();
            }

            this.acceptConfirm = new app.ConfirmWindow({
                model: this.model,
                parameters: {
                    template: this.templateConfirm({
                        action : action,
                        article_name: article_name
                    }),
                    titleConfirm: "Confirmación",
                    onConfirm: function () {
                        this.model.save(data, {wait: true,
                            success: function (model, resp) {
                                // complete proccess
                                window.Misc.removeSpinner({
                                    'wrap': _this.$el,
                                    'direct': false
                                });

                                // response success or error
                                var type = resp.success ? 'success' : 'alert',
                                    text = resp.success ?
                                        (resp.message !== undefined ? resp.message : '...')
                                        : resp.errors;

                                if( _.isObject( resp.errors ) ){

                                    var listError = '<ul>';

                                    $.each(resp.errors, function(field, item) {
                                         listError += '<li>'+ item[0] +'</li>';
                                    });
                                    listError += '</ul>';

                                    text = listError;
                                }

                                var config = {
                                    'text': text,
                                    'type': type
                                }
                                confCrop =  $.extend({}, _this.configAlert, config);

                                //complete proccess
                                if( resp.success !== undefined ){
                                    if( resp.success ){
                                        window.Misc.showAlertBox( confCrop );

                                    }else{
                                        window.Misc.showAlertBox( confCrop );
                                    }
                                }
                            }
                        });
                    }
                }
            });

            this.acceptConfirm.render();
        }
    });

})(jQuery, this, this.document);

/**
* Class ArticleListView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.ArticleListView = Backbone.View.extend({
        el: '#articles-content',
        templateResultCount: _.template( ($('#browse-result-count-tpl').html() || '') ),
        events: {
            //
        },
        parameters: {
			dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize: function (opts) {
            var _this = this;

            // extends parameters
            if( opts !== undefined && _.isObject(opts.parameters) ){
                this.parameters = _.extend({}, this.parameters, opts.parameters);
            }

            // initialize reference to elements
            this.$formFilter = this.$('#form-article-filter');
            this.$postsWrap = this.$('#tp_list-content-article');
            this.$wrapPagination = this.$('.wrap-pagination');
            this.$blockFiltersMenu = this.$('#content-form-article-filter');
            this.$noResults = this.$('#article-list > .no-results-filter');

			// set paginations
			this.$wrapPagination.each(function(index, el) {
				var pagination = new app.Paginator({
					className: 'right pagination tablet-text-right',
					collection: _this.collection,
					parameters: {
						'nameForm': _this.$formFilter,
						'data': _this.parameters.dataFilter
					}
				});

				$(el).html( pagination.render().el );

			}.bind(this));

            // Events Listeners
			this.listenTo( this.collection, 'add', this.addOne );
			this.listenTo( this.collection, 'reset', this.addAll );
			this.listenTo( this.collection, 'request', this.loadSpinner);
			this.listenTo( this.collection, 'sync', this.responseServer);
            this.on('getdata', this.getData);
        },

        render: function () {
            var _this = this;
            // set block filter
            this.$blockFiltersMenu.each(function(index, el) {
                var blockFilterMenu = new app.FilterData({
                    el: el,
                    collection: _this.collection,
                    parameters: {
                        'nameForm': _this.$formFilter,
                        'callBackFilter': function (newDataFilter) {

                            // navigate to route
                            // app.AppRouter.navigate(
                            //     Route.route('contenido.index', _.omit(newDataFilter, function (value, key) {
                            //         return key === 'codigo_estado' && value == window._tp.getState['active'];
                            //     })),
                            //     {trigger: false, replace: true}
                            // );
                            _this.getData(newDataFilter, true);
                        },
                        'dataFilter': _.extend({}, _this.parameters.dataFilter)
                    }
                });
            });
        },

        /**
        * get reset data
        * @param dataFilter Object
        * @param replace Boolean
        */
        getData: function  (dataFilter, replace) {
            dataFilter || (dataFilter = {});
            replace || (replace = false);

            // if data replaced to override dataFilter
            if(replace) {
                _.extend(this.parameters.dataFilter, _.omit(this.parameters.dataFilter, function (value, key, object) {
                    if( !_.findKey(dataFilter, key) ) {
                        delete object[key];
                    }
                    return !_.findKey(dataFilter, key);
                }), dataFilter);
            }else{
                _.extend(this.parameters.dataFilter, dataFilter);
            }

            var passedPage = parseInt(this.parameters.dataFilter.page),
                firstPage = this.collection.state.firstPage,
                pageSize = this.collection.state.pageSize;

            // Calculate passed page from query params
            passedPage = !_.isNaN(passedPage) ? (firstPage && passedPage) || passedPage - 1 : firstPage;

            this.collection.getPage(passedPage, {
                reset: true,
                data: _.clone(this.parameters.dataFilter)
            });
        },

        /**
		* fires libraries js and functions
		*/
        ready: function () {
            if( typeof window.initComponent.configEllipsis == 'function' ){
                window.initComponent.configEllipsis();
            }
        },

        /**
		* Render view comment by model
		* @param Object marketPlaceModel Model instance
		*/
		addOne: function (articleModel) {

		   var view = new app.ArticleItemView({
				model: articleModel,
				parameters: {
					dataFilter: this.parameters.dataFilter
				}
			});

			this.$postsWrap.append( view.render().el );

            if( (this.collection.indexOf(articleModel) + 1) >= this.collection.length ) {
                this.ready();
            }
		},

		/**
		* Render all view Marketplace of the collection
		*/
		addAll: function () {
            if(!this.collection.length) {
                this.$noResults.show();
                window.Misc.removeSpinner({'wrap': this.$postsWrap});
            }else {
                this.$noResults.hide();
            }

			this.$postsWrap.html('');
			this.collection.forEach( this.addOne, this );
		},

        /**
		* Load spinner on the request
		*/
		loadSpinner: function ( target, xhr, opts ) {
			window.Misc.setSpinner( this.$postsWrap );
		},

        /**
		* response of the server
		*/
		responseServer: function ( target, resp, opts ) {
			window.Misc.removeSpinner({
                'wrap': this.$postsWrap
            });

			// set result count
			this.resultCount(this.collection.state);
		},

		/**
		* set result count
		* @param Object states
		*/
		resultCount: function (states) {
            var fromResult = 0,
                toResult = 0;

			if( !(this.collection instanceof Backbone.PageableCollection) )
				return;

            if(this.collection.state.totalPages){
                fromResult = this.collection.state.currentPage <= this.collection.state.firstPage ? 1 : (this.collection.state.currentPage * this.collection.state.pageSize) + 1;
            }

			toResult = (this.collection.state.firstPage ? this.collection.state.currentPage : this.collection.state.currentPage + 1) * this.collection.state.pageSize;

			this.$('.wrap-result-count').html(this.templateResultCount({
				'from': fromResult,
				'to': toResult > this.collection.state.totalRecords ? this.collection.state.totalRecords : toResult,
				'totalRecords': this.collection.state.totalRecords
			}));
		},

		/**
		* change order by
		*/
		onOrdering: function (e) {
			var orderBy = $(e.target).find('option:selected').val();
			// filter new data
			this.trigger('getdata', {
				orderBy: orderBy
			});
		}
    });

})(jQuery, this, this.document);

/**
* Class ArticleSeoView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.ArticleSeoView = Backbone.View.extend({
        el: '#tab_general',
        events: {
            'submit #form-article-seo-general': 'addArticleSeo'
        },
        parameters: {
            codigo_contenido: null
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {
            _.bindAll(this, 'beforeRender', 'render', 'afterRender');

            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) ){
                this.parameters = $.extend({}, this.parameters, opts.parameters);
            }

            //Init Attribute
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };

            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });

            // Events listener custom
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );
        },

        /*
        * Render View Element
        */
        render: function() {
            // Initialize attributes
            this.$tags_contenido = this.$('#tags_contenido');

            if(this.model.id){
                this.referenceViews();
            }
        },

        /**
        * Fires before of run render function
        */
        beforeRender: function () {
            //
        },

        /**
        * Fires before of run render function
        */
        afterRender: function () {
            this.renderTagsPost();
        },

        /**
        * reference to views
        */
        referenceViews: function () {
            //
        },

        /*
         * Add article seo
        */
        addArticleSeo: function (e) {
            e.preventDefault();

            var data = window.Misc.formToJson( e.target );
            data.seo = true;
            data.seo_general = true;
            data.update_tags = true;

            this.model.save( data, {patch: true, wait: true} );
        },

        /**
        * Init Tags Input
        */
        renderTagsPost: function () {

            this.$tags_contenido.tagsInput({
                'autocomplete_url': document.url + Route.route('tag.index'),
                'autocomplete': { selectFirst:true, width:'300px', autoFill:true },
                'height': 'auto',
                'width': '100%',
                'interactive': true,
                'defaultText': 'Agrega una etiqueta',
                'removeWithBackspace' : true,
                'minChars' : 1,
                'placeholderColor' : '#666666'
            });
        }
   });

})(jQuery, this, this.document);

/**
* Class CategoryCreateEditView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.CategoryCreateEditView = Backbone.View.extend({
        el: '#category-content',
        events: {
            'submit #form-category': 'addCategory'
        },
        parameters: {

        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {

            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) )
                this.parameters = $.extend({}, this.parameters, opts.parameters);

            //Init Attribute
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };

            this.channelCategoryModel = new app.ChannelCategoryModel();

            // Events Listener
            this.listenTo( this.model, 'request', this.loadSpinner );
            this.listenTo( this.model, 'sync', this.responseServer );
        },

        /*
        * Render View Element
        */
        render: function() {
            //
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
            window.Misc.setSpinner( this.$el );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {

            window.Misc.removeSpinner({
                wrap: this.$el,
                direct: false
            });

            // response success or error
            var type = resp.success ? 'success' : 'alert',
                text = resp.success ?
                        (resp.message !== undefined ? resp.message : '...')
                            : resp.errors;

            if( _.isObject( resp.errors ) ) {

                var listError = '<ul>';

                $.each(resp.errors, function(field, item) {
                     listError += '<li>'+ item[0] +'</li>';
                });
                listError += '</ul>';

                text = listError;
            }

            var conf = {
                'text': text,
                'type': type
            };
            _.extend(this.configAlert, conf);

            //complete proccess
            if( resp.success !== undefined ) {
                if( resp.success ){

                    window.Misc.showAlertBox(this.configAlert);
                    app.AppRouter.navigate( Route.route('comunidad.categoria.edit',{categoria: this.model.get('codigo_categoria_canal')}) );

                }else {
                    window.Misc.showAlertBox(this.configAlert);
                }
            }
        },

        /*
         * Add category
        */
        addCategory: function (e) {
            e.preventDefault();

            var data = window.Misc.formToJson( e.target )
            this.model.save( data, {wait: true} );
        }
   });

})(jQuery, this, this.document);

/**
* Class CategoyListView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.CategoyListView = Backbone.View.extend({

        el: '#category-content',
        templateConfirm: _.template( ($('#confirm-category-tpl').html() || '') ),
        events: {
            'click .btn-search': 'search',
            'click .btn-clear': 'clear',
            'click .success': 'onModalConfirm',
            'click .danger': 'onModalConfirm'
        },
        parameters: {
            dataFilter: {}
        },

        /**
         * Constructor Method
         */
        initialize : function(opts) {
            this.channelCategoryModel = new app.ChannelCategoryModel();
        },

        /*
         * Render View Element
         */
        render: function() {

            // Initialize attributes
            this.$searchState       = this.$('#codigo_estado');
            this.$searchNombre      = this.$('#nombre_categoria_canal');
            this.$categoryListSearchTable    = this.$('#category-list-search-table');

            // overwrite model id attribute
            this.referenceViews();
        },

        /**
         * reference to views
         */
        referenceViews: function () {

            var _this = this;
            this.categoryListSearchTable = this.$categoryListSearchTable.DataTable({
                dom:"<'row'<'col-sm-5'i><'col-sm-7'p>>" +
                "<'row'<'col-sm-12'tr>>" +
                "<'row'<'col-sm-5'i><'col-sm-7'p>>",
                processing: true,
                serverSide: true,
                language: window.Misc.dataTableES(),
                ajax: {
                    url: window.Misc.urlFull( Route.route('comunidad.categoria.index') ),
                    data: function( data ) {
                        data.nombre_categoria_canal   = _this.$searchNombre.val();
                        data.codigo_estado  = _this.$searchState.val();
                    },
                },
                columns: [
                    { data: 'nombre_categoria_canal', name: 'nombre_categoria_canal'       },
                ],
                order: [
                    [ 0, 'asc' ]
                ],
                columnDefs: [
                    {
                        targets: 0,
                        render: function ( data, type, full, row ) {
                            var ucFirst = full.nombre_categoria_canal.charAt(0).toUpperCase() + full.nombre_categoria_canal.slice(1)

                            return '<a href="' + window.Misc.urlFull(Route.route('comunidad.categoria.edit', {categorium: full.codigo_categoria_canal}) ) + '" title="Ver categoría" style="color:#3FC1A5">'+ucFirst+'</a>';
                        }
                    },
                    {
                        targets: 1,
                        width: '10%',
                        orderable: false,
                        render: function ( data, type, full, row ) {
                            return '<a href="'+ window.Misc.urlFull(Route.route('comunidad.categoria.edit', {categorium: full.codigo_categoria_canal}) ) +'" title="Editar categoría" class="btn btn-default btn-xs primary"><i class="glyphicon glyphicon-pencil blue"></i></a>'+
                                '<a title="Inactivar categoría" data-id="'+ full.codigo_categoria_canal +'" class="btn btn-default btn-xs success"><i class="glyphicon glyphicon-ok green"></i></a>';
                        }
                    }
                ],
                fnRowCallback: function( row, data ) {
                    if ( data.codigo_estado == window._tp.getState['inactive'] ) {
                        $(row).find('.green').attr( "class", "glyphicon glyphicon-remove red" );
                        $(row).find('.success').attr( "title", "Activar categoría" );
                    }if(data.codigo_estado == window._tp.getState['active']){
                        $(row).find('.red').attr( "class", "glyphicon glyphicon-ok green" );
                    }
                }
            });
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
            window.Misc.setSpinner( this.$gridSearchTable );
        },

        search: function(e) {
            e.preventDefault();
            this.categoryListSearchTable.ajax.reload();
        },

        clear: function(e) {
            e.preventDefault();

            this.$searchState.val('');
            this.$searchNombre.val('');

            this.categoryListSearchTable.ajax.reload();
        },

        // Modal confirm
        onModalConfirm: function (e) {
            e.preventDefault();

            this.listenToOnce( this.channelCategoryModel, 'request', this.loadSpinner );

            var _this = this,
                data = {
                    'codigo_categoria_canal': $(e.currentTarget).data('id'),
                    'change_state': true
                };

            if( this.acceptConfirm instanceof Backbone.View ) {
                this.acceptConfirm.stopListening();
                this.acceptConfirm.undelegateEvents();
            }

            this.acceptConfirm = new app.ConfirmWindow({
                parameters: {
                    template: this.templateConfirm,
                    titleConfirm: "Confirmación",
                    onConfirm: function () {
                        _this.channelCategoryModel.save(data, {wait: true, patch: true,
                            success: function (model, resp) {
                                // complete proccess
                                window.Misc.removeSpinner({
                                    'wrap': _this.$el,
                                    'direct': false
                                });

                                // response success or error
                                var type = resp.success ? 'success' : 'alert',
                                    text = resp.success ?
                                        (resp.message !== undefined ? resp.message : '...')
                                        : resp.errors;

                                if( _.isObject( resp.errors ) ){

                                    var listError = '<ul>';

                                    $.each(resp.errors, function(field, item) {
                                         listError += '<li>'+ item[0] +'</li>';
                                    });
                                    listError += '</ul>';

                                    text = listError;
                                }

                                var config = {
                                    'text': text,
                                    'type': type
                                }
                                confCrop =  $.extend({}, _this.configAlert, config);

                                //complete proccess
                                if( resp.success !== undefined ){
                                    if( resp.success ){
                                        window.Misc.showAlertBox( confCrop );
                                        _this.categoryListSearchTable.ajax.reload( null, false );
                                    }else{
                                        window.Misc.showAlertBox( confCrop );
                                    }
                                }
                            }
                        });
                    }
                }
            });

            this.acceptConfirm.render();
        }
    });

})(jQuery, this, this.document);

/**
* Class ChannelCreateEditView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.ChannelCreateEditView = Backbone.View.extend({
        el: '#channel-content',
        templateProfessionSearch: _.template( ($('#search-professions-toggle-tpl').html() || '') ),
        events: {
            'click .round-button': 'onModal',
            'submit #form-channel': 'addChannel',
            'click .btn-add-profession': 'onProfessionSearchToggle',
            'submit #form-profession-channel': 'onAddProfession',
            'click #profession-tab': 'onGetProfessions'
        },
        parameters: {
            //
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {

            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) )
                this.parameters = $.extend({}, this.parameters, opts.parameters);

            //Init Attribute
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };

            this.$professionsSearch = this.$('#search-professions-toggle');

            this.channelCategoryModel = new app.ChannelCategoryModel();
            this.channelProfessionList = new app.ChannelProfessionsList();

            // Events Listener
            this.listenTo( this.model, 'request', this.loadSpinner );
            this.listenTo( this.model, 'sync', this.responseServer );
        },

        /*
        * Render View Element
        */
        render: function() {
            this.$searchName = this.$('#nombnre_profesion_persona');
            this.referenceViews();
        },

        /**
		* fires libraries js and functions
		*/
        ready: function () {

            if(typeof window.initComponent.select2Trigger == 'function' ){
                window.initComponent.select2Trigger();
            }
        },

        // Reference to view
        referenceViews: function () {
            var _this = this;

            // View list users channel
            this.userChannelModel = new app.UserChannelModel();

            var channelUserListView = new app.ChannelUserListView({
                el: this.$('.tp_x_content'),
				model: this.userChannelModel,
                collection: this.collection,
				parameters: {
                    data: _this.parameters.dataFilter,
                    channel: _this.model.get('codigo_canal')
				}
			});

            channelUserListView.trigger('getdata', {channel: this.model.get('codigo_canal')});
        },

        onGetProfessions: function () {

            // View list professions channel
            channelProfessionsListView = new app.ChannelProfessionsListView({
                el: this.$('.tp_x_content'),
                collection: this.channelProfessionList,
				parameters: {
                    channel: this.model.get('codigo_canal'),
                    data: { resource: window._tp.getResource['professions'] }
				}
            });

            channelProfessionsListView.trigger('getdata', {
                channel: this.model.get('codigo_canal'),
                resource: window._tp.getResource['professions']
            });
        },

        // Slide compenent search profession
        onProfessionSearchToggle: function (e) {
            e.preventDefault();

            // Render template in mode hide
            this.$professionsSearch.html( this.templateProfessionSearch() ).hide();
            this.$professionsSearch.slideToggle('slow');
            this.ready();
        },

        // Add user collection
        onAddProfession: function (e) {
            e.preventDefault();

            var _this = this,
                data = window.Misc.formToJson( e.target );

            data.channel = this.model.get('codigo_canal');
            data.codigo_tabla_vinculo_canal = window._tp.getResource['professions'];

            // Init spinner
            window.Misc.setSpinner( this.$el );

            this.channelProfessionList.trigger('store', data);

            window.Misc.removeSpinner({
                'wrap': this.$el,
                'direct': false
            });
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
            window.Misc.setSpinner( this.$el );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {
            window.Misc.removeSpinner({
                wrap: this.$el,
                direct: false
            });

            // response success or error
            var _this = this,
                type = resp.success ? 'success' : 'alert',
                text = resp.success ?
                        (resp.message !== undefined ? resp.message : '...')
                            : resp.errors;

            if( _.isObject( resp.errors ) ) {

                var listError = '<ul>';

                $.each(resp.errors, function(field, item) {
                     listError += '<li>'+ item[0] +'</li>';
                });
                listError += '</ul>';

                text = listError;
            }

            var conf = {
                'text': text,
                'type': type
            };
            _.extend(this.configAlert, conf);

            //complete proccess
            if( resp.success !== undefined ) {
                if( resp.success ){
                    window.Misc.showAlertBox(this.configAlert);

                    if(resp.redirect){
                        setTimeout(function(){
                            window.Misc.redirect( app.AppRouter.navigate( Route.route('comunidad.canal.edit',{canal: _this.model.get('codigo_canal') }) ) );
                        }, 3000);
                    }
                }else {
                    window.Misc.showAlertBox(this.configAlert);
                }
            }
        },

        /*
         * Add channel
        */
        addChannel: function (e) {
            e.preventDefault();

            var data = window.Misc.formToJson( e.target )
            this.model.save( data, {wait: true} );
        },

        // Open modal view
        onModal: function (e) {
            e.preventDefault();
            e.stopPropagation();

            this.modalChannelCategory = new app.FormSampleWindow({
                model: this.channelCategoryModel,
                parameters: {
                    template: _.template( ($('#form-modal-tpl').html() || '') ),
                    title: 'Agregar categoría'
                }
            });

            this.modalChannelCategory.render();
        }
   });

})(jQuery, this, this.document);

/**
* Class ChannelListView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.ChannelListView = Backbone.View.extend({

        el: '#channel-content',
        templateConfirm: _.template( ($('#confirm-channel-tpl').html() || '') ),
        templateButtonsAction: _.template( ($('#buttons-action-tpl').html() || '') ),
        events: {
            'click .btn-search': 'search',
            'click .btn-clear': 'clear',
            'click .success': 'onModalConfirm',
            'click .danger': 'onModalConfirm'
        },
        parameters: {
            dataFilter: {}
        },

        /**
         * Constructor Method
         */
        initialize : function(opts) {
            // extends parameters
            if( opts !== undefined && _.isObject(opts.parameters) ){
                this.parameters = $.extend({}, this.parameters, opts.parameters);
            }
            
            this.channelModel = new app.ChannelModel();
        },

        /*
         * Render View Element
         */
        render: function() {

            // Initialize attributes
            this.$channelListSearchTable    = this.$('#channel-list-search-table');
            this.$searchNombre              = this.$('#nombre_canal');
            this.$searchState               = this.$('#codigo_estado');

            // overwrite model id attribute
            this.referenceViews();
        },

        /**
         * reference to views
         */
        referenceViews: function () {

            var _this = this;
            this.channelListSearchTable = this.$channelListSearchTable.DataTable({
                dom:"<'row'<'col-sm-5'i><'col-sm-7'p>>" +
                "<'row'<'col-sm-12'tr>>" +
                "<'row'<'col-sm-5'i><'col-sm-7'p>>",
                processing: true,
                serverSide: true,
                language: window.Misc.dataTableES(),
                ajax: {
                    url: window.Misc.urlFull( Route.route('comunidad.canal.index') ),
                    data: function( data ) {
                        data.nombre_canal   = _this.$searchNombre.val();
                        data.codigo_estado  = _this.$searchState.val();
                    },
                },
                columns: [
                    { data: 'nombre_canal', name: 'nombre_canal'       },
                    { data: 'descripcion_canal',  name: 'descripcion_canal' },
                ],
                order: [
                    [ 0, 'asc' ]
                ],
                columnDefs: [
                    {
                        targets: 0,
                        render: function ( data, type, full, row ) {
                            var ucFirst = full.nombre_canal.charAt(0).toUpperCase() + full.nombre_canal.slice(1);
                            return '<a href="' + window.Misc.urlFull(Route.route('comunidad.canal.edit', {canal: full.codigo_canal}) ) + '" title="Ver canal" style="color:#3FC1A5">'+ucFirst+'</a>';
                        }
                    },
                    {
                        targets: 2,
                        width: '10%',
                        orderable: false,
                        className: 'text-center',
                        render: function ( data, type, full, row ) {
                            return _this.templateButtonsAction( {full: full} )
                        }
                    }
                ]
            });
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
            window.Misc.setSpinner( this.$gridSearchTable );
        },

        search: function(e) {
            e.preventDefault();
            this.channelListSearchTable.ajax.reload();
        },

        clear: function(e) {
            e.preventDefault();

            this.$searchState.val('');
            this.$searchNombre.val('');

            this.channelListSearchTable.ajax.reload();
        },

        // Modal confirm
        onModalConfirm: function (e) {
            e.preventDefault();

            this.listenToOnce( this.channelModel, 'request', this.loadSpinner );

            var _this = this,
                template,
                target = $(e.currentTarget);
                data = {
                    'codigo_canal': target.data('id'),
                    'change_state': true
                };

            if( this.acceptConfirm instanceof Backbone.View ) {
                this.acceptConfirm.stopListening();
                this.acceptConfirm.undelegateEvents();
            }

            this.acceptConfirm = new app.ConfirmWindow({
                parameters: {
                    template: this.templateConfirm( {
                        channel: target.data('name'),
                        action: target.data('action'),
                        count: target.data('inscribed'),
                        codigo_estado: target.data('state')
                    } ),
                    titleConfirm: "Confirmación",
                    onConfirm: function () {
                        _this.channelModel.save(data, {wait: true, patch: true,
                            success: function (model, resp) {
                                // complete proccess
                                window.Misc.removeSpinner({
                                    'wrap': _this.$el,
                                    'direct': false
                                });

                                // response success or error
                                var type = resp.success ? 'success' : 'alert',
                                    text = resp.success ?
                                        (resp.message !== undefined ? resp.message : '...')
                                        : resp.errors;

                                if( _.isObject( resp.errors ) ){

                                    var listError = '<ul>';

                                    $.each(resp.errors, function(field, item) {
                                         listError += '<li>'+ item[0] +'</li>';
                                    });
                                    listError += '</ul>';

                                    text = listError;
                                }

                                var config = {
                                    'text': text,
                                    'type': type
                                }
                                confCrop =  $.extend({}, _this.configAlert, config);

                                //complete proccess
                                if( resp.success !== undefined ){
                                    if( resp.success ){
                                        window.Misc.showAlertBox( confCrop );
                                        _this.channelListSearchTable.ajax.reload( null, false );
                                    }else{
                                        window.Misc.showAlertBox( confCrop );
                                    }
                                }
                            }
                        });
                    }
                }
            });

            this.acceptConfirm.render();
        }
    });

})(jQuery, this, this.document);

/**
* Class ChannelProfessionItemView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.ChannelProfessionItemView = Backbone.View.extend({
        tagName: 'tr',
        template: _.template( ($('#list-assignment-profession-tpl').html() || '') ),
        templateConfirm: _.template( ($('#confirm-channel-profession-tpl').html() || '') ),
        events: {
            'click .danger': 'onRemove'
        },
        parameters: {
            //
        },

        /**
        * Constructor Method
        */
        initialize: function (opts) {
            if( opts !== undefined && _.isObject(opts.parameters) )
                this.parameters = _.extend({}, this.parameters, opts.parameters);

            // initialize attributes

            // Events listeners
            this.listenTo(this.model, 'destroy', this.remove);
            this.listenTo(this.model, 'request', this.loadSpinner);
            this.listenTo(this.model, 'sync', this.responseServer);
        },

        /**
        * Render View Element
        */
        render: function () {
            var attributes = this.model.toJSON();

            this.$el.html( this.template(attributes) );

            // references to elements

            return this;
        },

        /**
        * remove DOM element
        */
        remove: function () {

            this.$el.fadeOut('fast', function() {
                this.$el.remove();
            }.bind(this));
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function ( target, xhr, opts ) {

            if( target instanceof Backbone.Model )
                window.Misc.setSpinner( this.$el );
        },

        /**
        * response of the server
        */
        responseServer: function ( target, resp, opts ) {

            window.Misc.removeSpinner({
                wrap: this.$el,
                direct: false
            });
        },

        /**
        * remove item and send a request to the server
        */
        onRemove: function (e) {
            e.preventDefault();

            var action = $(e.currentTarget).attr('data-action'),
                profession_name = $(e.currentTarget).attr('data-name');

            var deleteConfirm = new app.ConfirmWindow({
                model: this.model,
                parameters: {
                    template:this.templateConfirm( {
                        action : action,
                        profession_name: profession_name
                    } ),
                    titleConfirm: 'Eliminar profesión',
                    callBack: function (respState, resp, dataFilter) {

                        if( respState ) {
                            window.Misc.showAlertBox({
                                text: resp.message !== undefined ? resp.message : '...',
                                type: 'success'
                            });
                        }
                    }
                }
            });
            deleteConfirm.render();
        }
    });

})(jQuery, this, this.document)

/**
* Class ChannelProfessionsListView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.ChannelProfessionsListView = Backbone.View.extend({
        tagName: 'table',
        templateResultCount: _.template( ($('#browse-result-count-tpl').html() || '') ),
        events: {
            //
        },
        parameters: {
            dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize : function(opts){

            // Extend options parameters
            if( opts !== undefined && _.isObject(opts.parameters) ){
                this.parameters = _.extend({}, this.parameters, opts.parameters);
            }

            // Initialize attributes
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };

            var _this = this;

            // initialize reference to elements
            this.$formFilter    = this.$('#channel-profession-filter');
            this.$noResults     = this.$('#article-list > .no-results-filter');
            this.$wrapPagination    = this.$('.wrap-pagination-professions');
            this.$blockFiltersMenu  = this.$('#channel-profession-filter-content');

			// set paginations
			this.$wrapPagination.each(function(index, el) {

				var pagination = new app.Paginator({
					className: 'right pagination tablet-text-right',
					collection: _this.collection,
					parameters: {
						'nameForm': this.$formFilter,
						'data': _.extend(_this.parameters.dataFilter, _this.parameters.data)
					}
				});

				$(el).html( pagination.render().el );

			}.bind(this));

            // set block filter
            this.$blockFiltersMenu.each(function(index, el) {
                var blockFilterMenu = new app.FilterData({
                    el: el,
                    collection: _this.collection,
                    parameters: {
                        'nameForm': _this.$formFilter,
                        'callBackFilter': function (newDataFilter) {
                            _this.getData(_.extend(newDataFilter, _this.parameters.data ? { channel: _this.parameters.channel, resource: window._tp.getResource['professions'] } : _this.parameters.data ), true);
                        },
                        'dataFilter': _.extend({
                            channel: _this.parameters.channel
                        }, _this.parameters.dataFilter)
                    }
                });
            });

            // Events Listener
            this.listenTo( this.collection, 'add', this.addOne );
            this.listenTo( this.collection, 'reset', this.addAll );
            this.listenTo( this.collection, 'request', this.loadSpinner );
            this.listenTo( this.collection, 'sync', this.responseServer );

            // custom events listener
            this.listenTo( this.collection, 'store', this.storeOne );

             // Events Listener custome
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );

            this.on('getdata', this.getData);
        },

        /**
        * get reset data
        *
        */
        getData: function  (dataFilter, replace) {
            dataFilter || (dataFilter = {});
            replace || (replace = false);

            // if data replaced to override dataFilter
            if(replace) {
                _.extend(this.parameters.dataFilter, _.omit(this.parameters.dataFilter, function (value, key, object) {
                    if( !_.findKey(dataFilter, key) ) {
                        delete object[key];
                    }
                    return !_.findKey(dataFilter, key);
                }), dataFilter);
            }else{
                _.extend(this.parameters.dataFilter, dataFilter);
            }

            var passedPage = parseInt(this.parameters.dataFilter.page),
                firstPage = this.collection.state.firstPage,
                pageSize = this.collection.state.pageSize;

            // Calculate passed page from query params
            passedPage = !_.isNaN(passedPage) ? (firstPage && passedPage) || passedPage - 1 : firstPage;

            this.collection.getPage(passedPage, {
                reset: true,
                data: _.clone(this.parameters.dataFilter)
            });
        },

        /**
        * fires libraries js
        */
        ready: function () {

            // reload plugins
        },

        /**
        * Render view comment by model
        * @param Object linkChannelModel Model instance
        */
        addOne: function (linkChannelModel, collection, opts) {
            if( _.isUndefined(linkChannelModel.id) ){
                return;
            }

            var view = new app.ChannelProfessionItemView({
                model: linkChannelModel
            });

            this.$el.find('tbody').append( view.render().el );
            this.ready();
        },

        /**
        * Render all view jury of the collection
        */
        addAll: function () {
            if(!this.collection.length) {
                this.$noResults.show();
            }else {
                this.$noResults.hide();
            }

            this.$el.find('tbody').html('');
            this.collection.forEach( this.addOne, this );
        },

        /**
        * stores a assignment jury
        * @param form element
        */
        storeOne: function ( data ) {

            data || (data = {});
            this.collection.create(data, {patch:true, wait:true});
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function ( target, xhr, opts ) {

            this.$noResults.css('display', 'none');

            if( target instanceof Backbone.Collection )
                window.Misc.setSpinner( this.$el );
        },

        /**
        * response of the server
        */
        responseServer: function ( target, resp, opts ) {

            if( target instanceof Backbone.Collection && !target.length ){
                this.$noResults.fadeIn('fast');
            }else {
                this.$noResults.css('display', 'none');
            }

            // response success or error
            var type = resp.success ? 'success' : 'alert',
                text = resp.success ?
                        (resp.message !== undefined ? resp.message : '...')
                            : resp.errors;

            if( _.isObject( resp.errors ) ) {

                var listError = '<ul>';

                $.each(resp.errors, function(field, item) {
                     listError += '<li>'+ item[0] +'</li>';
                });
                listError += '</ul>';

                text = listError;
            }

            var conf = {
                'text': text,
                'type': type
            };
            _.extend(this.configAlert, conf);

            // remove spinner
            window.Misc.removeSpinner({
                'wrap': this.$el,
                'direct': false
            });

            //complete proccess
            if( resp.success !== undefined ) {
                if( resp.success ){

                    window.Misc.showAlertBox(this.configAlert);

                }else {
                    window.Misc.showAlertBox(this.configAlert);
                    return false;
                }
            }

            // set result count
			this.resultCount(this.collection.state);
        },

        /**
		* set result count
		* @param Object states
		*/
		resultCount: function (states) {
            var fromResult = 0,
                toResult = 0;

			if( !(this.collection instanceof Backbone.PageableCollection) )
				return;

            if(this.collection.state.totalPages){
                fromResult = this.collection.state.currentPage <= this.collection.state.firstPage ? 1 : (this.collection.state.currentPage * this.collection.state.pageSize) + 1;
            }

			toResult = (this.collection.state.firstPage ? this.collection.state.currentPage : this.collection.state.currentPage + 1) * this.collection.state.pageSize;

			this.$('.wrap-result-count-professions').html(this.templateResultCount({
				'from': fromResult,
				'to': toResult > this.collection.state.totalRecords ? this.collection.state.totalRecords : toResult,
				'totalRecords': this.collection.state.totalRecords
			}));
		}
   });

})(jQuery, this, this.document);

/**
* Class ChannelUserItemView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.ChannelUserItemView = Backbone.View.extend({
        tagName: 'li',
        template: _.template( ($('#user-role-list-tpl').html() || '') ),
        events: {
            'click .danger': 'onModalConfirm',
            'click .activate': 'onModalConfirm'
        },
        parameters: {
            dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize: function (opts) {
            // extends parameters
            if( opts !== undefined && _.isObject(opts.parameters) ) {

                this.parameters = _.extend({}, this.parameters, opts.parameters);
            }

            // Events Listener
			this.listenTo( this.model, "change", this.render );
            this.listenTo( this.model, 'destroy', this.remove );
        },

        /*
        * Render View Element
        */
        render: function () {
            var attributes = this.model.toJSON();
            this.$el.html( this.template(attributes) );
            return this;
        },

        /**
        * remove DOM element
        */
        remove: function () {
            this.$el.fadeOut('fast', function() {
                this.$el.remove();
            }.bind(this));
        },

        onModalConfirm: function (e) {
            e.preventDefault();
            e.stopPropagation();

            var _this = this,
                collection = this.model.collection,
                type = $(e.currentTarget).data('type')
                body_message = $(e.currentTarget).data('message'),
                attributes = this.model.toJSON();

            this.acceptConfirm = new app.ConfirmWindow({
                model: this.model,
                parameters: {
                    template: !body_message ? _.template($("#confirm-user-tpl").html() || "") : _.template($("#confirm-activation-user-tpl").html() || ""),
                    titleConfirm: type === 'delete' ? 'Eliminar usuario' : 'Activación de usuario',
                    bodyMessage: body_message ? body_message : null,
                    type: type,
                    callBack: function (respState, resp, dataFilter) {

                        if( respState ) {
                            window.Misc.showAlertBox({
                                text: resp.message !== undefined ? resp.message : '...',
                                type: 'success'
                            });

                            window.Misc.removeSpinner({
                                'wrap': _this.$el.parents(),
                                'direct': false
                            });
                            collection.remove(_this.model);
                        }
                    }
                }
            });

            this.acceptConfirm.render();
        }
    });

})(jQuery, this, this.document);

/**
* Class ChannelUserListView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.ChannelUserListView = Backbone.View.extend({
        templateResultCount: _.template( ($('#browse-result-count-tpl').html() || '') ),
        templateUsersSearch: _.template( ($('#search-users-toggle-tpl').html() || '') ),
        events: {
            'click .btn-add': 'onUserSearchToggle',
            'submit #form-user-channel': 'onAddUser'
        },
        parameters: {
			dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize: function (opts) {
            var _this = this;

            // extends parameters
            if( opts !== undefined && _.isObject(opts.parameters) ){
                this.parameters = _.extend({}, this.parameters, opts.parameters);
            }

            //Init Attribute
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };

            // initialize reference to elements
            this.$formFilter    = this.$('#channel-user-filter');
            this.$postsWrap     = this.$('#list-content-article');
            this.$usersSearch   = this.$('#search-users-toggle');
            this.$noResults     = this.$('#article-list > .no-results-filter');
            this.$wrapPagination    = this.$('.wrap-pagination');
            this.$blockFiltersMenu  = this.$('#channel-user-filter-content');

			// set paginations
			this.$wrapPagination.each(function(index, el) {

				var pagination = new app.Paginator({
					className: 'right pagination tablet-text-right',
					collection: _this.collection,
					parameters: {
						'nameForm': this.$formFilter,
						'data': _.extend(_this.parameters.dataFilter, _this.parameters.data)
					}
				});

				$(el).html( pagination.render().el );

			}.bind(this));

            // set block filter
            this.$blockFiltersMenu.each(function(index, el) {
                var blockFilterMenu = new app.FilterData({
                    el: el,
                    collection: _this.collection,
                    parameters: {
                        'nameForm': _this.$formFilter,
                        'callBackFilter': function (newDataFilter) {
                            _this.getData(_.extend(newDataFilter, _this.parameters.data ? { channel: _this.parameters.channel } : _this.parameters.data ), true);
                        },
                        'dataFilter': _.extend({
                            channel: _this.parameters.channel
                        }, _this.parameters.dataFilter)
                    }
                });
            });

            // Events Listeners
			this.listenTo( this.collection, 'add', this.addOne );
            this.listenTo( this.collection, 'reset', this.addAll );
			this.listenTo( this.collection, 'request', this.loadSpinner);
			this.listenTo( this.collection, 'sync', this.responseServer);
            if(!_.isUndefined(this.parameters.channel)){
                this.on('getdata', this.getData);
            }
        },

        render: function () {
            //
        },

        /**
        * get reset data
        *
        */
        getData: function  (dataFilter, replace) {
            dataFilter || (dataFilter = {});
            replace || (replace = false);

            // if data replaced to override dataFilter
            if(replace) {
                _.extend(this.parameters.dataFilter, _.omit(this.parameters.dataFilter, function (value, key, object) {
                    if( !_.findKey(dataFilter, key) ) {
                        delete object[key];
                    }
                    return !_.findKey(dataFilter, key);
                }), dataFilter);
            }else{
                _.extend(this.parameters.dataFilter, dataFilter);
            }

            var passedPage = parseInt(this.parameters.dataFilter.page),
                firstPage = this.collection.state.firstPage,
                pageSize = this.collection.state.pageSize;

            // Calculate passed page from query params
            passedPage = !_.isNaN(passedPage) ? (firstPage && passedPage) || passedPage - 1 : firstPage;

            this.collection.getPage(passedPage, {
                reset: true,
                data: _.clone(this.parameters.dataFilter)
            });
        },

        /**
		* fires libraries js and functions
		*/
        ready: function () {
            if( typeof window.initComponent.configEllipsis == 'function' ){
                window.initComponent.configEllipsis();
            }
        },

        /**
		* Render view comment by model
		* @param Object UserChannelModel Model instance
		*/
		addOne: function (UserChannelModel) {

            if (UserChannelModel.changed && UserChannelModel.changed.success != false) {
                var view = new app.ChannelUserItemView({
                    model: UserChannelModel,
                    parameters: {
                        dataFilter: this.parameters.dataFilter
                    }
                });

                this.$postsWrap.append( view.render().el );

                if( (this.collection.indexOf(UserChannelModel) + 1) >= this.collection.length ) {
                    this.ready();
                }
            }
		},

		/**
		* Render all view Course of the collection
		*/
		addAll: function () {

            if(!this.collection.length) {
                this.$noResults.show();
            }else {
                this.$noResults.hide();
            }

			this.$postsWrap.html('');
			this.collection.forEach( this.addOne, this );
		},

        /**
		* Load spinner on the request
		*/
		loadSpinner: function ( target, xhr, opts ) {
			window.Misc.setSpinner( this.$el );
		},

        /**
		* response of the server
		*/
		responseServer: function ( target, resp, opts ) {
			window.Misc.removeSpinner({
                'wrap': this.$el,
				'direct': false
            });

			// set result count
			this.resultCount(this.collection.state);
		},

        // Slide compenent search user
        onUserSearchToggle: function (e) {
            e.preventDefault();

            // Render template in mode hide
            this.$usersSearch.html( this.templateUsersSearch() ).hide();
            this.$usersSearch.slideToggle('slow');
        },

        // Add user collection
        onAddUser: function (e) {
            e.preventDefault();
            e.stopPropagation();

            var _this = this,
                data = window.Misc.formToJson( e.target );

            data.channel = this.parameters.channel;

            window.Misc.setSpinner( this.$el );

            this.collection.create(data, {wait: true, reset: true,
                success: function(model, resp, opts){

                window.Misc.removeSpinner({
                    'wrap': this.$el,
                    'direct': false
                });

                // response success or error
                var type = resp.success ? 'success' : 'alert',
                    text = resp.success ?
                        (resp.message !== undefined ? resp.message : '...')
                        : resp.errors;

                if( _.isObject( resp.errors ) ){

                    var listError = '<ul>';

                    $.each(resp.errors, function(field, item) {
                        listError += '<li>'+ item[0] +'</li>';
                    });
                    listError += '</ul>';

                    text = listError;
                }

                var config = {
                    'text': text,
                    'type': type
                }
                _.extend(_this.configAlert, config);

                //complete proccess
                if( resp.success !== undefined ){
                    if( resp.success ){
                        window.Misc.showAlertBox( _this.configAlert );
                        this.$('#correo_electronico_filter_data').val('');
                        this.$('#nombre_usuario_filter_data').val('');
                    }else{
                        window.Misc.showAlertBox( _this.configAlert );
                    }
                }
            }.bind(this)});
        },

		/**
		* set result count
		* @param Object states
		*/
		resultCount: function (states) {
            var fromResult = 0,
                toResult = 0;

			if( !(this.collection instanceof Backbone.PageableCollection) )
				return;

            if(this.collection.state.totalPages){
                fromResult = this.collection.state.currentPage <= this.collection.state.firstPage ? 1 : (this.collection.state.currentPage * this.collection.state.pageSize) + 1;
            }

			toResult = (this.collection.state.firstPage ? this.collection.state.currentPage : this.collection.state.currentPage + 1) * this.collection.state.pageSize;

			this.$('.wrap-result-count').html(this.templateResultCount({
				'from': fromResult,
				'to': toResult > this.collection.state.totalRecords ? this.collection.state.totalRecords : toResult,
				'totalRecords': this.collection.state.totalRecords
			}));
		},

		/**
		* change order by
		*/
		onOrdering: function (e) {
			var orderBy = $(e.target).find('option:selected').val();
			// filter new data
			this.trigger('getdata', {
				orderBy: orderBy
			});
		}
    });

})(jQuery, this, this.document);

/**
* Class PublishChannelsItemView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.PublishChannelsItemView = Backbone.View.extend({
        tagName: 'li',
        template: _.template( ($('#list-channels-publish-tpl').html() || '') ),
        events: {
            //
        },
        parameters: {
            dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize: function (opts) {
            //
        },

        /*
        * Render View Element
        */
        render: function () {
            var attributes = this.model.toJSON();
            this.$el.html( this.template(attributes) );

            return this;
        }
    });

})(jQuery, this, this.document);

/**
* Class PublishCreateEditView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.PublishCreateEditView = Backbone.View.extend({
        el: '#publish-content',
        templateCalendar: _.template( ($('#module-resource-calendar-tpl').html() || '') ),
        templateBlog: _.template( ($('#module-resource-blog-tpl').html() || '') ),
        templateCourse: _.template( ($('#module-resource-course-tpl').html() || '') ),
        templateProgram: _.template( ($('#module-resource-program-tpl').html() || '') ),
        events: { 
            'submit #form-publish-channels': 'addPublish',
            'change #codigo_modulo': 'onDataModule',
            'change #codigo_recurso_modulo': 'onResourceModule',
            'ifChanged #publish_general': 'onPublishGeneral',
            'ifChanged .publish_channels': 'onPublishchannels'
        },
        parameters: {
            //
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {
            // initialize reference to elements
            this.$sectionContent = this.$('#content-list-channels');
            this.$postsWrap = this.$('#list-channels-publish');
            this.$noResults = this.$('#content-list-channels > .no-results-filter');

            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 20000,
                'speedOpen': 500,
                'speedClose': 500
            };

            // initialize model
            this.model = new app.PublishModel();

            // initialize collection
            this.channelsContentList = new app.ChannelsContentList();

            // Events Listeners
            this.listenTo( this.model, 'request', this.loadSpinner );
            this.listenTo( this.model, 'sync', this.responseServer );
			this.listenTo( this.channelsContentList, 'add', this.addOne );
			this.listenTo( this.channelsContentList, 'reset', this.addAll );
			this.listenTo( this.channelsContentList, 'change', this.addAll );
			this.listenTo( this.channelsContentList, 'request', this.loadSpinner);
			this.listenTo( this.channelsContentList, 'sync', this.responseServer);
        },

        /*
        * Render View Element
        */
        render: function() {
            //
        },

        /**
		* Render view comment by model
		* @param Object channelContent Model instance
		*/
		addOne: function (channelContent) {
            if(channelContent.get('codigo_canal')){
                var view = new app.PublishChannelsItemView({
                    model: channelContent
                });

                this.$postsWrap.append( view.render().el );

                if( (this.channelsContentList.indexOf(channelContent) + 1) >= this.channelsContentList.length ) {
                    this.ready();
                }
            }
		},

		/**
		* Render all view Course of the collection
		*/
		addAll: function () {

            if(!this.channelsContentList.length) {
                this.$noResults.show();
            }else {
                this.$noResults.hide();
            }

			this.$postsWrap.html('');
			this.channelsContentList.forEach( this.addOne, this );
		},

        /**
        * fires libraries jscourseModel
        */
        ready: function () {
            if( typeof window.initComponent.select2Trigger == 'function' ){
                window.initComponent.select2Trigger();
            }

            if( typeof window.initComponent.icheckTrigger == 'function' ){
                window.initComponent.icheckTrigger();
            }
        },

        // Get data module
        onDataModule: function (e) {
            e.preventDefault();
            var module_code = $(e.target).val();

            if(module_code == window._tp.getModule['calendar']){
                this.$('#module-resource').html( this.templateCalendar );
            }

            if(module_code == window._tp.getModule['course']){
                this.$('#module-resource').html( this.templateCourse );
            }

            if(module_code == window._tp.getModule['blog']){
                this.$('#module-resource').html( this.templateBlog );
            }

            if(module_code == window._tp.getModule['program']){
                this.$('#module-resource').html( this.templateProgram );
            }

            this.ready();
            this.onClearCollection();
        },

        // Get data resource module
        onResourceModule: function (e) {
            e.preventDefault();

            var resource_module = $(e.target).val(),
                module_code = this.$('#codigo_modulo').val(),
                type = 'list';

            if(resource_module){
                this.channelsContentList.fetch({data: {tipo_contenido: module_code, id_contenido: resource_module, type: type}, reset: true});
            }

            this.onClearCollection();
        },

        // Clear collection list wiew
        onClearCollection: function () {
            if(this.channelsContentList.length){
                var collection = this.channelsContentList;
                _.each(_.clone(collection.models), function(model) {
                    model.clear();
                    collection.remove(model, {reset: true});
                });
            }
        },

        // Remove checkboxes cheched
        onPublishGeneral: function (e) {
            e.preventDefault();
            var checkedChannels = this.$('.publish_channels').parent('[class*="icheckbox"]');

            // for (var i = 0; i < checkedChannels.length; i++) {
            //     if (this.$(checkedChannels[i]).hasClass("checked")) {
            //         this.$(checkedChannels[i]).iCheck('uncheck');
            //     }
            // }
        },

        // Remove chechbox general
        onPublishchannels: function () {
            var checkedChannels = this.$('#publish_general').parent('[class*="icheckbox"]');

            // if (this.$(checkedChannels).hasClass("checked")) {
            //     this.$(checkedChannels).iCheck('uncheck');
            // }
        },

        addPublish: function (e) {
            e.preventDefault();

            var data = window.Misc.formToJson( e.target );

            if(!data.codigo_modulo){
                window.Misc.showAlertBox( {text: 'Debes seleccionar un módulo', type: 'alert'} );
                return;
            }

            if(!data.codigo_recurso_modulo){
                var resource = '';

                if(data.codigo_modulo == window._tp.getModule['calendar']){
                    resource = 'un evento';
                }

                if(data.codigo_modulo == window._tp.getModule['course']){
                    resource = 'un curso';
                }

                if(data.codigo_modulo == window._tp.getModule['blog']){
                    resource = 'un blog';
                }

                if(data.codigo_modulo == window._tp.getModule['program']){
                    resource = 'una convocatoria';
                }

                window.Misc.showAlertBox( {text: 'Debes seleccionar ' + resource, type: 'alert'} );
                return;
            }

            if(!data.channel){
                window.Misc.showAlertBox( {text: 'Debes seleccionar mínimo un canal o la opción general', type: 'alert'} );
                return;
            }

            this.model.save( data, {wait: true} );

        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
            window.Misc.setSpinner( this.$sectionContent );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {
            var _this = this;

            window.Misc.removeSpinner({
                wrap: this.$sectionContent,
                direct: false
            });

            // response success or error
            var type = resp.success ? 'success' : 'alert',
                text = resp.success ?
                        (resp.message !== undefined ? resp.message : '...')
                            : resp.errors;

            if( _.isObject( resp.errors ) ) {

                var listError = '<ul>';

                $.each(resp.errors, function(field, item) {
                     listError += '<li>'+ item[0] +'</li>';
                });
                listError += '</ul>';

                text = listError;
            }

            var conf = {
                'text': text,
                'type': type
            };
            _.extend(this.configAlert, conf);

            //complete proccess
            if( resp.success !== undefined ) {
                if( resp.success ){
                    window.Misc.showAlertBox( this.configAlert );
                    this.onClearCollection();
                    this.clearFields();
                }else {
                    window.Misc.showAlertBox( this.configAlert );
                }
            }
        },

        clearFields: function () {
            this.$('#codigo_modulo').val('');
            this.$('#section-content-resource').remove();
            this.onPublishchannels();
        }

    });

})(jQuery, this, this.document);

/**
* Class CourseContentItemView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.CourseContentItemView = Backbone.View.extend({
        tagName: 'li',
        className: 'dd-item dd3-item',
        templateCourseContent: _.template( ($('#item-attachment-theme-tpl').html() || '') ),
        templateConfirm: _.template( ($('#course-attachment-delete-tpl').html() || '') ),
        events: {
            'click .edit-course-content': 'onEdit',
            'click .active-course-content-theme': 'onModalConfirm',
            'click .inactive-course-content-theme': 'onModalConfirm',
        },
		parameters: {
		   template: 'templateCourseContent'
		},
        /**
        * Constructor Method
        */
        initialize: function (opts) {
            // extends parameters
            if( opts !== undefined && _.isObject(opts.parameters) ) {

                this.parameters = _.extend({}, this.parameters, opts.parameters);
            }

            this.$el.data('codigo_contenido_curso', this.model.get('codigo_contenido_curso'));
            this.$el.data('orden_contenido_curso', this.model.get('orden_contenido_curso'));

            // Events Listener
			this.listenTo( this.model, "change", this.render );
        },

        /*
        * Render View Element
        */
        render: function () {
            var attributes = this.model.toJSON();
			this.$el.html( this[this.parameters.template](attributes) );

            return this;
        },

        /*
        * Modal edit content
        */
        onEdit: function (e) {
            e.preventDefault();

            this.sendCourseContent = new app.CourseContentWindow({
                model: this.model,
                parameters: {
                    data:{
                        codigo_contenido_curso: this.model.get('codigo_contenido_curso'),
                        codigo_curso: this.parameters.codigo_curso,
                        codigo_tema_curso: this.model.get('codigo_tema_curso')
                    }
                }
            });

            this.sendCourseContent.render();
        },


        /*
        * Modal Confirm
        */
        onModalConfirm: function (e) {
            e.preventDefault();
            e.stopPropagation();

            var _this = this,
                data = {
                    'change_state': true
                };

            if( this.acceptConfirm instanceof Backbone.View ) {
                this.acceptConfirm.stopListening();
                this.acceptConfirm.undelegateEvents();
            }

            this.acceptConfirm = new app.ConfirmWindow({
                model: this.model,
                parameters: {
                    template: this.templateConfirm,
                    titleConfirm: "Confirmación",
                    onConfirm: function () {
                        this.model.save(data, {wait: true,
                            success: function (model, resp) {
                                // complete proccess
                                window.Misc.removeSpinner({
                                    'wrap': _this.$el,
                                    'direct': false
                                });

                                // response success or error
                                var type = resp.success ? 'success' : 'alert',
                                    text = resp.success ?
                                        (resp.message !== undefined ? resp.message : '...')
                                        : resp.errors;

                                if( _.isObject( resp.errors ) ){

                                    var listError = '<ul>';

                                    $.each(resp.errors, function(field, item) {
                                         listError += '<li>'+ item[0] +'</li>';
                                    });
                                    listError += '</ul>';

                                    text = listError;
                                }

                                var config = {
                                    'text': text,
                                    'type': type
                                }
                                _.extend(_this.configAlert, config);

                                //complete proccess
                                if( resp.success !== undefined ){
                                    if( resp.success ){
                                        window.Misc.showAlertBox({
                                            text: resp.message,
                                            type: 'success',
                                            closeTime: 5000
                                        });
                                    }else{
                                        window.Misc.showAlertBox({
                                            text: resp.error,
                                            type: 'alert',
                                            closeTime: 5000
                                        });
                                    }
                                }
                            }
                        });
                    }
                }
            });

            this.acceptConfirm.render();
        },
    });

})(jQuery, this, this.document);

/**
* Class CourseCreateEditView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.CourseCreateEditView = Backbone.View.extend({
        el: '#course-content',
        templateUrlExternal: _.template( ($('#url-external-course-tpl').html() || '') ),
        events: {
            'submit #form-course': 'addCourse',
            'change #codigo_orientacion_curso': 'onFields',
            'click #twitter-tab': 'onRenderViewTabTwitter',
            'click #facebook-tab': 'onRenderViewTabFacebook',
            'apply.daterangepicker #fecha_apertura_curso': 'onDate'
        },
        parameters: {
            codigo_curso: null
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {
            _.bindAll(this, 'beforeRender', 'render', 'afterRender', 'onReadyFile', 'onDeleteFile', 'onCompleteLoadFile', 'onCompleteFetchFiles');

            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) ){
                this.parameters = $.extend({}, this.parameters, opts.parameters);
            }

            //Init Attribute
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };

            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });

            if(this.model.id){
                this.fieldsShow(this.$el.find('#codigo_orientacion_curso').val());
            }
            
            // Events Listener
            this.listenTo( this.model, 'request', this.loadSpinner );
            this.listenTo( this.model, 'sync', this.responseServer );

            // Events listener custom
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );
        },

        /*
        * Render View Element
        */
        render: function() {
            // references
            this.$wrapperCourseThemes = this.$('#wrapper-render-themes');

            // Initialize attributes
            this.$formCreate = this.$('#form-course');
            this.$formAddThemes = this.$('#form-add-themes-course');
            this.$wrapperImgToCrop = this.$('#wrap-course-uploader-tocrop');

            this.referenceViews();
        },

        /**
        * Fires before of run render function
        */
        beforeRender: function () {
            //
        },

        /**
        * Fires before of run render function
        */
        afterRender: function () {
            // render uploader and cropper of image
            this.setImgUploaderCrop();
            this.ready();
        },

        /**
        * fires libraries js
        */
        ready: function () {
            var _this = this;

            if( typeof window.initComponent.datepickerTrigger == 'function' ){
                window.initComponent.datepickerTrigger();
            }

            // input mask
            this.$(":input").inputmask();
        },

        /**
        * reference to views
        */
        referenceViews: function () {

            this.courseThemeView = new app.CourseThemeView({
                el: this.$wrapperCourseThemes,
                model: this.model,
                collection: this.collection
            });

            this.courseThemeView.render();

            if( this.$('#section-channel-content').length > 0 ){
                // Render multiselect channel content
                this.channelContentView = new app.ChannelContentView({
                    el: this.$('#section-channel-content'),
                    parameters:{
                        id_contenido: this.model.get('codigo_curso'),
                        tipo_contenido: window._tp.getModule['course']
                    }
                });
            }

            if(this.model.id){
                this.courseSeoView = new app.CourseSeoView({
                    model: this.model
                });
                this.courseSeoView.render();
            }
        },

        /**
        * Render view tap facebook
        */
        onRenderViewTabFacebook: function () {     
            // Tab facebook
            if ( this.socialSeoView instanceof Backbone.View ){
                this.socialSeoView.stopListening();
                this.socialSeoView.undelegateEvents();
            }

            this.socialSeoView = new app.SocialSeoView({
                el: '#tab_facebook',
                model: this.model,
                parameters: {
                    social: 'facebook',
                    fieldimage: 'imagen_facebook',
                    data: {
                        nombre: this.model.get('nombre_facebook'),
                        imagen: this.model.get('imagen_facebook'),
                        descripcion: this.model.get('descripcion_facebook')
                    }
                }
            });
            this.socialSeoView.render();
        },

        /**
        * Render view tap twitter
        */
        onRenderViewTabTwitter: function () {
            if ( this.socialSeoView instanceof Backbone.View ){
                this.socialSeoView.stopListening();
                this.socialSeoView.undelegateEvents();
            }

            // Tab twitter
            this.socialSeoView = new app.SocialSeoView({
                el: '#tab_twitter',
                model: this.model,
                parameters: {
                    social: 'twitter',
                    fieldimage: 'imagen_twitter',
                    data: {
                        nombre: this.model.get('nombre_twitter'),
                        imagen: this.model.get('imagen_twitter'),
                        descripcion: this.model.get('descripcion_twitter')
                    }
                }
            });
            this.socialSeoView.render();
        },

        // Event change field
        onFields: function (e) {
            e.preventDefault();
            this.fieldsShow($(e.target).val());
        },

        // Render section url external and survey
        fieldsShow: function (param) {
            var urlExternalProgram = this.$el.find('#url-external-course');

            if( param == window._tp.courseOrientation['external'] ){
                urlExternalProgram.html( this.templateUrlExternal );
            }

            if( param == window._tp.courseOrientation['internal'] ){
                $('#url-external-section').remove();
            }
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
            window.Misc.setSpinner( this.$el );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {

            window.Misc.removeSpinner({
                wrap: this.$el,
                direct: false
            });

            // response success or error
            var type = resp.success ? 'success' : 'alert',
                text = resp.success ?
                        (resp.message !== undefined ? resp.message : '...')
                            : resp.errors;

            if( _.isObject( resp.errors ) ) {

                var listError = '<ul>';

                $.each(resp.errors, function(field, item) {
                     listError += '<li>'+ item[0] +'</li>';
                });
                listError += '</ul>';

                text = listError;
            }

            var conf = {
                'text': text,
                'type': type
            };
            _.extend(this.configAlert, conf);

            //complete proccess
            if( resp.success !== undefined ) {
                if( resp.success ){
                    window.Misc.showAlertBox(this.configAlert);

                    if(resp.redirect){
                        window.Misc.redirect( app.AppRouter.navigate( Route.route('curso.edit',{curso: this.model.get('codigo_curso')}) ) );
                    }
                }else {
                    window.Misc.showAlertBox(this.configAlert);
                    return false;
                }
            }
        },

        /**
        * Add new course
        */
        addCourse: function (e) {
            e.preventDefault();

            var data = window.Misc.formToJson( e.target )
            this.model.save( data, {wait: true, patch: true} );
        },

        // ===============================================================
		//              start of image uploader crop
		// ===============================================================

		/**
		* set image uploader crop
		*/
		setImgUploaderCrop: function () {

			var _this = this;

			this.$wrapperImgToCrop.imageUploaderCrop({
				formCrop: this.$('#form-course'),
				imgCrop: this.$('#img-course-tocrop'),
				previewImg: this.$('#course-preview-tocrop'),
				uploaderImg: this.$('#uploader-course-image'),
				templateImgUploader: 'qq-img-uploader-crop-template',
                btnToCrop: this.$('#btn-to-crop'),
				configImg: {
					maxWidthImg : 770 * 4,
					maxHeightImg : 500 * 4,
					minWidthImg : 770,
                    minHeightImg : 500
				},
				uploadding: {
					inputName: 'file',
					endpoint: document.url + Route.route('file.temp'),
					customHeaders: {
						'X-CSRF-TOKEN': $('meta[name="csrf-token"]').attr('content'),
						'X-XSRF-TOKEN': window.Misc.getCsrf().getCookie('XSRF-TOKEN')
					},
					params: {
						'_token': $('meta[name="csrf-token"]').attr('content')
					}
				},
				cropping: {
					endpoint: document.url + Route.route('file.crop'),
					params: {}
				},
				extraDropzones: [this.$('#image-crop-course')],
				// Events handlers
				callbacks: {
					onLoadImg: function ($uploaderImg, id, name) {

						window.Misc.setSpinner( $uploaderImg );
					},
					onCompleteLoad: function ($uploaderImg, id, name, res) {
						$uploaderImg.find('.qq-uploader').css( {'border': 'none'} );

						window.Misc.removeSpinner({
							'wrap': $uploaderImg,
							'direct': false
						});

                        if(res.success){
                            window.Misc.showAlertBox({
                                text: 'La imagen ha sido cargada correctamente, por favor recortela antes de enviar el formulario!!',
                                type: 'info'
                            });
                        }
					},
					onCropping: function (jcrop_img) {
						window.Misc.setSpinner( this.$element.find('.iuc__content-image-to-crop') );
					},
					onCropComplete: function (jcrop_img, resp, jqXHR) {
						// response success or error
						var confCrop = {},
							type = resp.success ? 'success' : 'alert',
							text = resp.success ?
								(resp.message !== undefined ? resp.message : '')
								: resp.errors;

						if( _.isObject( resp.errors ) ){

							var listError = '<ul>';

							$.each(resp.errors, function(field, item) {
								 listError += '<li>'+ item[0] +'</li>';
							});
							listError += '</ul>';

							text = listError;
						}

						var conf = {
							wrapper: this.$element.find('.iuc__content-image-to-crop'),
							text: text,
							type: type
						};
						confCrop = $.extend({}, _this.configAlert, conf);

						if( resp.success !== undefined ) {

                            if( resp.success ){
                                _this.$('[name="imagen_curso"]').val(resp.file_path);
                                window.Misc.showAlertBox( confCrop );
							}else{
								window.Misc.showAlertBox( confCrop );
							}
						}

						window.Misc.removeSpinner({
							'wrap': this.$element.find('.iuc__content-image-to-crop'),
							'direct': false
						});
					},
					onCropError: function (jcrop_img, jqXHR, error) {
						var confCrop = {},
							conf = {
								wrapper: this.$element.find('.iuc__content-image-to-crop'),
								text: 'La imagen no puede ser ajustada.',
								type: 'alert',
								close: true
							};

						confCrop = $.extend({}, _this.configAlert, conf);

						window.Misc.removeSpinner({
							'wrap': this.$element.find('.iuc__content-image-to-crop'),
							'direct': false
						});
						window.Misc.showAlertBox( confCrop );
					}
				},
                messages: window._tp.messages,
                showMessage: function (message) {
                    return window.Misc.alertDialog({
                        text: message
                    });
				},
				showConfirm: function (message) {
					var promise = new qq.Promise();

                    window.Misc.confirmDialog({
                        text: message,
                        onConfirm: function (notice, result) {
                            return promise.success(result);
                        },
                        onCancel: function () {
                            return promise.failure();
                        }
                    });
					return promise;
				},
				showPrompt: function (message, defaultValue) {
					var promise = new qq.Promise();

                    window.Misc.promptDialog({
                        text: message,
                        prompt_default: defaultValue,
                        onConfirm: function (notice, val) {
                            return promise.success(val);
                        },
                        onCancel: function () {
                            return promise.failure('');
                        }
                    });
					return promise;
				}
			});
		},

        onDate: function (e) {
            e.preventDefault();

            var initDate = $(e.target).val();

            $('#fecha_cierre_curso').daterangepicker({
                startDate: initDate,
                minDate: initDate,
                singleDatePicker: true,
                locale: {
                    format: 'YYYY-MM-DD'
                }
            });
        },

        // Uploader

        renderUploaderFile: function () {
            var _this = this;

            this.uploaderFile = $('#upload-attach-course');

            this.uploaderFile.fineUploader({
                debug: false,
                template: 'qq-attachments-template',
                session: {
                    endpoint: window.Misc.urlFull(Route.route('adjunto.cursos.index')),
                    params: {
                        'codigo_curso': _this.model.get('codigo_curso'),
                    },
                    refreshOnRequest: false
                },
                request: {
                    inputName: 'file',
                    endpoint: window.Misc.urlFull(Route.route('adjunto.cursos.index')),
                    customHeaders: {
                        'X-CSRF-TOKEN': $('meta[name="csrf-token"]').attr('content'),
                        'X-XSRF-TOKEN': window.Misc.getCsrf().getCookie('XSRF-TOKEN')
                    },
                    params: {
                        '_token': $('meta[name="csrf-token"]').attr('content'),
                        'codigo_curso': _this.model.get('codigo_curso')
                    }
                },
                deleteFile: {
                    enabled: true,
                    endpoint: window.Misc.urlFull(Route.route('adjunto.cursos.index')),
                    customHeaders: {
                        'X-CSRF-TOKEN': $('meta[name="csrf-token"]').attr('content'),
                        'X-XSRF-TOKEN': window.Misc.getCsrf().getCookie('XSRF-TOKEN')
                    }
                },
                thumbnails: {
                    placeholders: {
                        waitingPath: window.Misc.urlFull('img/waiting-generic.png'),
                        notAvailablePath: window.Misc.urlFull('img/not_available-generic.png')
                    }
                },
                autoUpload: true,
                multiple: true,
                validation: {
                    allowedExtensions: ['doc', 'pdf'],
                    itemLimit: 0,
                    stopOnFirstInvalidFile: false,
                    sizeLimit: (8 * 1024) * 1024 // 8 MB = (8 * 1024) * 1024 bytes
                },
                // Events handlers
                callbacks: {
                    onSubmitted: _this.onReadyFile,
                    onComplete: _this.onCompleteLoadFile,
                    onSessionRequestComplete: _this.onCompleteFetchFiles,
                    onSubmitDelete: this.onDeleteFile,
                    onStatusChange: function (id, oldStatus, newStatus) {
                        if(newStatus == qq.status['UPLOAD_SUCCESSFUL']) {
                            window.setTimeout(function () {
                                var $itemFile = _this.uploaderFile.fineUploader('getItemByFileId', id);
                            }, 500);
                        }
                    }
                },
                dragAndDrop: {
                    extraDropzones: []
                },
                text: {
                    fileInputTitle: 'Carga un archivo',
                    failUpload: 'La carga falló',
                    paused: 'Pausado',
                    waitingForResponse: 'Procesando...',
                },
                messages: window._tp.messages,
                showMessage: function (message) {
                    return window.Misc.alertDialog({
                        text: message
                    });
                },
                showConfirm: function (message) {
                    var promise = new qq.Promise();

                    window.Misc.confirmDialog({
                        text: message,
                        onConfirm: function (notice, result) {
                            return promise.success(result);
                        },
                        onCancel: function () {
                            return promise.failure();
                        }
                    });
                    return promise;
                },
                showPrompt: function (message, defaultValue) {
                    var promise = new qq.Promise();

                    window.Misc.promptDialog({
                        text: message,
                        prompt_default: defaultValue,
                        onConfirm: function (notice, val) {
                            return promise.success(val);
                        },
                        onCancel: function () {
                            return promise.failure('');
                        }
                    });
                    return promise;
                }
            });
        },

        onReadyFile: function (id, name) {
            this.ready();
        },

        onCompleteLoadFile: function (id, name, resp) {
            var _this = this;
            this.uploaderFile = $('#upload-attach-course');
            var dataAttachment = {
                'direccion_adjunto': resp.file_path,
                'nombre_adjunto': name,
                'codigo_convocatoria': this.model.get('codigo_convocatoria')
            };
            var $itemFile = this.uploaderFile.fineUploader('getItemByFileId', id);
            this.itemWasLoaded($itemFile, dataAttachment);
            this.AttachmentModel.idAttribute = null;
            this.AttachmentModel.save(dataAttachment, { type: 'POST', wait: true, success: function(){
                _this.parameters.data.push({"codigo_adjunto" : _this.AttachmentModel.get('codigo_adjunto')});
            }});
        },

        onDeleteFile: function(id) {
            var data = this.parameters.data[id];
            var parameters = {
                "codigo_curso": this.model.get('codigo_curso'),
                "codigo_adjunto": data.codigo_adjunto
            };
            this.uploaderFile.fineUploader('setDeleteFileParams', parameters, id);
        },

        onCompleteFetchFiles: function (resp, success) {
            this.uploaderFile = $('#upload-attach-course');        
            if (Array.isArray(resp)) {
                this.parameters.data = resp;
            } else {
                return false
            }
            var _this = this,
                count = 0;
            if( success ) {
                _.each(resp, function(file) {

                    var $itemFile = this.uploaderFile.fineUploader('getItemByFileId', count);
                    this.itemWasLoaded($itemFile, file);

                    count++;
                }, this);
            }
        },

        itemWasLoaded: function ($itemFile, fileObj) {
            // console.log(fileObj);
            $itemFile.find('.preview-link').attr('href', fileObj.direccion_adjunto);
            // reload plugins function
            this.ready();

            $itemFile.find('select').addClass('qq-hide')
                .next('.select2-container').addClass('qq-hide');
        },
   });

})(jQuery, this, this.document);

/**
* Class CourseItemView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.CourseItemView = Backbone.View.extend({
        tagName: 'li',
        template: _.template( ($('#course-list-tpl').html() || '') ),
        templateConfirm: _.template( ($('#confirm-course-tpl').html() || '') ),
        events: {
            'click .btn-active': 'onModalConfirm',
            'click .btn-inactive': 'onModalConfirm'
        },
        parameters: {
            dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize: function (opts) {
            // extends parameters
            if( opts !== undefined && _.isObject(opts.parameters) ) {

                this.parameters = _.extend({}, this.parameters, opts.parameters);
            }

            // Events Listener
			this.listenTo( this.model, "change", this.render );
        },

        /*
        * Render View Element
        */
        render: function () {
            var attributes = this.model.toJSON();
            this.$el.html( this.template(attributes) );
            return this;
        },

        // Modal confirm
        onModalConfirm: function (e) {
            e.preventDefault();

            var _this = this,
                data = {
                    'change_state': true
                };

            if( this.acceptConfirm instanceof Backbone.View ) {
                this.acceptConfirm.stopListening();
                this.acceptConfirm.undelegateEvents();
            }

            this.acceptConfirm = new app.ConfirmWindow({
                model: this.model,
                parameters: {
                    template: this.templateConfirm,
                    titleConfirm: "Confirmación",
                    onConfirm: function () {
                        this.model.save(data, {wait: true,
                            success: function (model, resp) {
                                // complete proccess
                                window.Misc.removeSpinner({
                                    'wrap': _this.$el,
                                    'direct': false
                                });

                                // response success or error
                                var type = resp.success ? 'success' : 'alert',
                                    text = resp.success ?
                                        (resp.message !== undefined ? resp.message : '...')
                                        : resp.errors;

                                if( _.isObject( resp.errors ) ){

                                    var listError = '<ul>';

                                    $.each(resp.errors, function(field, item) {
                                         listError += '<li>'+ item[0] +'</li>';
                                    });
                                    listError += '</ul>';

                                    text = listError;
                                }

                                var config = {
                                    'text': text,
                                    'type': type
                                }
                                confCrop =  $.extend({}, _this.configAlert, config);

                                //complete proccess
                                if( resp.success !== undefined ){
                                    if( resp.success ){
                                        window.Misc.showAlertBox( confCrop );

                                    }else{
                                        window.Misc.showAlertBox( confCrop );
                                    }
                                }
                            }
                        });
                    }
                }
            });

            this.acceptConfirm.render();
        }
    });

})(jQuery, this, this.document);

/**
* Class CourseListView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.CourseListView = Backbone.View.extend({
        el: '#course-content',
        templateResultCount: _.template( ($('#browse-result-count-tpl').html() || '') ),
        events: {
            //
        },
        parameters: {
			dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize: function (opts) {
            var _this = this;

            // extends parameters
            if( opts !== undefined && _.isObject(opts.parameters) ){

                this.parameters = _.extend({}, this.parameters, opts.parameters);
            }

            // initialize reference to elements
            this.$formFilter = this.$('#form-course-filter');
            this.$postsWrap = this.$('#tp_list-content-article');
            this.$wrapPagination = this.$('.wrap-pagination');
            this.$blockFiltersMenu = this.$('#content-form-course-filter');
            this.$noResults = this.$('#article-list > .no-results-filter');

			// set paginations
			this.$wrapPagination.each(function(index, el) {

				var pagination = new app.Paginator({
					className: 'right pagination tablet-text-right',
					collection: _this.collection,
					parameters: {
						'nameForm': '#form-course-filter',
						'data': _this.parameters.dataFilter
					}
				});

				$(el).html( pagination.render().el );

			}.bind(this));

            // Events Listeners
			this.listenTo( this.collection, 'add', this.addOne );
			this.listenTo( this.collection, 'reset', this.addAll );
			this.listenTo( this.collection, 'request', this.loadSpinner);
			this.listenTo( this.collection, 'sync', this.responseServer);
            this.on('getdata', this.getData);
        },

        render: function () {
            var _this = this;

            // set block filter
			this.$blockFiltersMenu.each(function(index, el) {
				var blockFilterMenu = new app.FilterData({
					el: el,
					collection: _this.collection,
					parameters: {
						'nameForm': _this.$formFilter,
						'callBackFilter': function (newDataFilter) {

                            // navigate to route
                            app.AppRouter.navigate(
                                Route.route('curso.index'),
                                {trigger: false, replace: true}
                            );
                            _this.getData(newDataFilter, true);
                        },
                        'dataFilter': _.extend({}, _this.parameters.dataFilter)
					}
				});
			});
        },

        /**
        * get reset data
        * @param dataFilter Object
        * @param replace Boolean
        */
        getData: function  (dataFilter, replace) {

            dataFilter || (dataFilter = {});
            replace || (replace = false);

            // if data replaced to override dataFilter
            if(replace) {
                _.extend(this.parameters.dataFilter, _.omit(this.parameters.dataFilter, function (value, key, object) {
                    if( !_.findKey(dataFilter, key) ) {
                        delete object[key];
                    }
                    return !_.findKey(dataFilter, key);
                }), dataFilter);
            }else{
                _.extend(this.parameters.dataFilter, dataFilter);
            }

            var passedPage = parseInt(this.parameters.dataFilter.page),
                firstPage = this.collection.state.firstPage,
                pageSize = this.collection.state.pageSize;

            // Calculate passed page from query params
            passedPage = !_.isNaN(passedPage) ? (firstPage && passedPage) || passedPage - 1 : firstPage;

            this.collection.getPage(passedPage, {
                reset: true,
                data: _.clone(this.parameters.dataFilter)
            });
        },

        /**
		* fires libraries js and functions
		*/
        ready: function () {
            if( typeof window.initComponent.configEllipsis == 'function' ){
                window.initComponent.configEllipsis();
            }
        },

        /**
		* Render view comment by model
		* @param Object courseModel Model instance
		*/
		addOne: function (courseModel) {

		    var view = new app.CourseItemView({
				model: courseModel,
				parameters: {
					dataFilter: this.parameters.dataFilter
				}
			});

			this.$postsWrap.append( view.render().el );

            if( (this.collection.indexOf(courseModel) + 1) >= this.collection.length ) {
                this.ready();
            }
		},

		/**
		* Render all view Course of the collection
		*/
		addAll: function () {
            if(!this.collection.length) {
                this.$noResults.show();
                window.Misc.removeSpinner({'wrap': this.$postsWrap});
            }else {
                this.$noResults.hide();
            }

			this.$postsWrap.html('');
			this.collection.forEach( this.addOne, this );
		},

        /**
		* Load spinner on the request
		*/
		loadSpinner: function ( target, xhr, opts ) {

			window.Misc.setSpinner( this.$postsWrap );
		},

        /**
		* response of the server
		*/
		responseServer: function ( target, resp, opts ) {

			window.Misc.removeSpinner({
				'wrap': this.$el,
				'direct': false
			});

			window.Misc.removeSpinner({'wrap': this.$postsWrap})

			// set result count
			this.resultCount(this.collection.state);
		},

		/**
		* set result count
		* @param Object states
		*/
		resultCount: function (states) {
            var fromResult = 0,
                toResult = 0;

			if( !(this.collection instanceof Backbone.PageableCollection) )
				return;

            if(this.collection.state.totalPages){
                fromResult = this.collection.state.currentPage <= this.collection.state.firstPage ? 1 : (this.collection.state.currentPage * this.collection.state.pageSize) + 1;
            }

			toResult = (this.collection.state.firstPage ? this.collection.state.currentPage : this.collection.state.currentPage + 1) * this.collection.state.pageSize;

			this.$('.wrap-result-count').html(this.templateResultCount({
				'from': fromResult,
				'to': toResult > this.collection.state.totalRecords ? this.collection.state.totalRecords : toResult,
				'totalRecords': this.collection.state.totalRecords
			}));
		},

		/**
		* change order by
		*/
		onOrdering: function (e) {
			var orderBy = $(e.target).find('option:selected').val();
			// filter new data
			this.trigger('getdata', {
				orderBy: orderBy
			});
		}
    });

})(jQuery, this, this.document);

/**
* Class CourseSeoView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.CourseSeoView = Backbone.View.extend({
        el: '#tab_general',
        events: {
            'submit #form-course-seo-general': 'addCourseSeo'
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {
            _.bindAll(this, 'beforeRender', 'render', 'afterRender');

            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) ){
                this.parameters = $.extend({}, this.parameters, opts.parameters);
            }

            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });

            // Events listener custom
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );
        },

        /*
        * Render View Element
        */
        render: function() {
            // Initialize attributes
            this.$tags_curso = this.$('#tags_curso');

            if(this.model.id){
                this.referenceViews();
            }
        },

        /**
        * Fires before of run render function
        */
        beforeRender: function () {
            //
        },

        /**
        * Fires before of run render function
        */
        afterRender: function () {
            this.renderTagsPost();
        },

        /**
        * reference to views
        */
        referenceViews: function () {
            //
        },

        /*
         * Add article seo
        */
        addCourseSeo: function (e) {
            e.preventDefault();

            var data = window.Misc.formToJson( e.target );
            data.seo = true;
            data.seo_general = true;
            data.update_tags = true;

            this.model.save( data, {patch: true, wait: true} );
        },

        /**
        * Init Tags Input
        */
        renderTagsPost: function () {

            this.$tags_curso.tagsInput({
                'autocomplete_url': document.url + Route.route('tag.index'),
                'autocomplete': { selectFirst:true, width:'300px', autoFill:true },
                'height': 'auto',
                'width': '100%',
                'interactive': true,
                'defaultText': 'Agrega una etiqueta',
                'removeWithBackspace' : true,
                'minChars' : 1,
                'placeholderColor' : '#666666'
            });
        }
   });

})(jQuery, this, this.document);

/**
* Class CourseThemeView extends of Backbone View
* @author TuProyecto || Desarrolladora : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.CourseThemeView = Backbone.View.extend({
        template: _.template( ($('#item-theme-course-tpl').html() || '') ),
        events: {
            'submit #form-add-themes-course' : 'onAddTheme'
        },
        parameters: {
            dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {
            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) )
                this.parameters = $.extend({}, this.parameters, opts.parameters);

            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 20000,
                'speedOpen': 500,
                'speedClose': 500
            };

            // Reference to elements
            this.$wrapperThemes = this.$('#accordion');

            // Events Listener
            this.listenTo( this.collection, 'change', this.render );
			this.listenTo( this.collection, 'add', this.addOne );
			this.listenTo( this.collection, 'reset', this.addAll );
			this.listenTo( this.collection, 'sync', this.responseServer);
            this.listenTo( this.collection, 'request', this.loadSpinner );

            // Events Listener custome
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );

        },

        /*
        * Render View Element
        */
        render: function() {
            this.$formAddThemes = this.$('#form-add-themes-course');
        },

        /**
		* fires libraries js and functions
		*/
        ready: function () {
            if( typeof window.initComponent.validateForm == 'function' ){
                window.initComponent.validateForm();
            }

            if( typeof window.initComponent.configEllipsis == 'function' ){
                window.initComponent.configEllipsis();
            }
        },

        /**
		* Render view comment by model
		* @param Object courseTheme Model instance
		*/
		addOne: function (courseTheme) {

            var view = new app.CourseThemeListView({
				model: courseTheme,
				parameters: _.extend(this.parameters, {
					template: 'templateThemeCourse'
				})
			});

			this.$wrapperThemes.append( view.render().el );

            this.resetFields( this.$formAddThemes.find('[name="fields_themes_course"]') );
		},

        /**
		* Render all view Course of the collection
		*/
		addAll: function () {
			this.$wrapperThemes.html('');
			this.collection.forEach( this.addOne, this );
		},

        /**
		* add new development activity
		*/
		onAddTheme: function (e) {
			e.preventDefault();

			var _this = this,
                data = window.Misc.formToJson(this.$formAddThemes),
				newData = _.pick(data, 'nombre_tema_curso', 'objetivo_tema_curso');
			newData['codigo_curso'] = this.model.get('codigo_curso');

            this.collection.create(newData, {success: function(model, resp, opts){

                window.Misc.removeSpinner({
                    'wrap': this.$el,
                    'direct': false
                });

                // response success or error
                var type = resp.success ? 'success' : 'alert',
                    text = resp.success ?
                        (resp.message !== undefined ? resp.message : '...')
                        : resp.errors;

                if( _.isObject( resp.errors ) ){

                    var listError = '<ul>';

                    $.each(resp.errors, function(field, item) {
                         listError += '<li>'+ item[0] +'</li>';
                    });
                    listError += '</ul>';

                    text = listError;
                }

                var config = {
                    'text': text,
                    'type': type
                }
                _.extend(_this.configAlert, config);

                //complete proccess
                if( resp.success !== undefined ){
                    if( resp.success ){
                        window.Misc.showAlertBox( _.extend({title:'Mensaje'}, _this.configAlert) );
                    }else{
                        window.Misc.showAlertBox( _.extend({title:'Información'}, _this.configAlert) );
                    }
                }
            }.bind(this)});
		},

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
            window.Misc.setSpinner( this.$wrapperThemes );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {
            //complete proccess
            window.Misc.removeSpinner({
                'wrap': this.$el,
                'direct': false
            });
        },

        /**
		* reset form fields
		* @param parentForm Element
		*/
		resetFields: function (parentForm) {
			// reset inputs
            $(':input', parentForm).not(':button, :submit, :reset, :hidden, :checkbox, :radio').val('').removeAttr();

			this.ready();
		}
   });

})(jQuery, this, this.document);

/**
* Class CourseThemeListView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

	app.CourseThemeListView = Backbone.View.extend({
        templateThemeCourse: _.template( ($('#item-theme-course-tpl').html() || '') ),
        templateConfirm: _.template( ($('#course-theme-delete-tpl').html() || '') ),
		events: {
            'change .dd': 'onGetNestable',
            'click .active-theme': 'onModalConfirm',
            'click .inactive-theme': 'onModalConfirm',
            'click .edit-course-theme': 'onEdit',
            'click .attachment-accordion': 'onGetAttachment',
            'click .add-attachment-theme': 'onModalAttachment'
		},
		parameters: {
		   template: 'templateThemeCourse'
		},

		/**
		* Constructor Method
		*/
		initialize : function(opts) {

			// extend parameters
			if(!_.isUndefined(opts) && _.isObject(opts.parameters))
				this.parameters = $.extend({}, this.parameters, opts.parameters);

            // Collection attachments
            this.courseContentList = new app.CourseContentList();
            this.courseContentList.comparator = 'orden_contenido_curso';

			// Events Listener
			this.listenTo( this.model, 'change', this.render );
			this.listenTo( this.courseContentList, 'add', this.addCourseContent );
			this.listenTo( this.courseContentList, 'reset', this.addCourseContents );
            this.listenTo( this.courseContentList, 'request', this.loadSpinner );
            this.listenTo( this.courseContentList, 'sync', this.responseServer );
		},

		// view render
		render : function () {
			var attributes = this.model.toJSON();
			this.$el.html( this[this.parameters.template](attributes) );

            // Reference to elements
            this.$wrapperContent = this.$('#nestable');

			return this;
		},

        /**
		* fires libraries js and functions
		*/
        ready: function () {
            if( typeof window.initComponent.configNestable == 'function' ){
                window.initComponent.configNestable();
            }

            if( typeof window.initComponent.configEllipsis == 'function' ){
                window.initComponent.configEllipsis();
            }
        },

        /**
        * Change position
        */
        onGetNestable: function (e) {
            var _this = this;
            var sortedItems = $(e.target).nestable('serialize');

            _.each(sortedItems, function (sortItem, indx) {
                sortItem.orden_contenido_curso = indx + 1;
            });

            $.post( window.Misc.urlFull( Route.route('curso.tema.contenido.orden') ), {
                '_token': $('meta[name=csrf-token]').attr('content'),
                data: sortedItems
            }).success( function (resp){

                window.Misc.removeSpinner({
                    wrap: _this.$el,
                    direct: false
                });

                //complete proccess
                if( resp.success !== undefined ) {
                    if( resp.success ){
                        window.Misc.showAlertBox({
                            text: resp.message,
                            type: 'success',
                            closeTime: 5000
                        });

                        // Sort new collection
                        _this.courseContentList.set(sortedItems, {merge:true, add:false, remove:false});
                    }else {
                        window.Misc.showAlertBox({
                            text: resp.errors,
                            type: 'alert',
                            closeTime: 5000
                        });

                        // Sort initial collection
                        _this.addCourseContents();
                    }
                }
            });

        },

        /**
		* Render view comment by model
		* @param Object coursecontent Model instance
		*/
		addCourseContent: function (coursecontent) {
            var view = new app.CourseContentItemView({
				model: coursecontent,
				parameters: {
					template: 'templateCourseContent',
                    codigo_curso:this.model.get('codigo_curso')
				}
			});

			this.$wrapperContent.find('ol').append( view.render().el );
            this.ready();
		},

        /**
		* Render all view Course of the collection
		*/
		addCourseContents: function () {
			this.$wrapperContent.find('ol').html('');
			this.courseContentList.forEach( this.addCourseContent, this );
		},

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
            window.Misc.setSpinner( this.$el );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {
            window.Misc.removeSpinner({
                wrap: this.$el,
                direct: false
            });
        },

        /*
        * Modal edit content
        */
       onEdit: function (e) {
        e.preventDefault();

        console.log("Edit THEME!", this.model.toJSON());

        this.editCourseTheme = new app.CourseThemeWindow({
            model: this.model,
            parameters: {
                data:{
                   
                }
            }
        });

        this.editCourseTheme.render();
    },

        /**
        * Modal course content
        */
		onModalAttachment: function (e) {
			e.preventDefault();

            // Course content model
            this.courseContentModel = new app.CourseContentModel();
            this.listenToOnce( this.courseContentModel, 'change:codigo_contenido_curso', function (model) {
                this.courseContentList.add(model);
            });

            this.sendCourseContent = new app.CourseContentWindow({
                model: this.courseContentModel,
                parameters: {
                    data:{
                        codigo_curso: this.model.get('codigo_curso'),
                        codigo_tema_curso: this.model.get('codigo_tema_curso')
                    }
                }
            });

            this.sendCourseContent.render();
		},

        /*
        * Modal Confirm
        */
        onModalConfirm: function (e) {
            e.preventDefault();
            e.stopPropagation();

            var _this = this,
                data = {
                    'change_state': true
                };

            if( this.acceptConfirm instanceof Backbone.View ) {
                this.acceptConfirm.stopListening();
                this.acceptConfirm.undelegateEvents();
            }

            this.acceptConfirm = new app.ConfirmWindow({
                model: this.model,
                parameters: {
                    template: this.templateConfirm,
                    titleConfirm: "Confirmación",
                    onConfirm: function () {
                        this.model.save(data, {wait: true,
                            success: function (model, resp) {
                                // complete proccess
                                window.Misc.removeSpinner({
                                    'wrap': _this.$el,
                                    'direct': false
                                });

                                // response success or error
                                var type = resp.success ? 'success' : 'alert',
                                    text = resp.success ?
                                        (resp.message !== undefined ? resp.message : '...')
                                        : resp.errors;

                                if( _.isObject( resp.errors ) ){

                                    var listError = '<ul>';

                                    $.each(resp.errors, function(field, item) {
                                         listError += '<li>'+ item[0] +'</li>';
                                    });
                                    listError += '</ul>';

                                    text = listError;
                                }

                                //complete proccess
                                if( resp.success !== undefined ){
                                    if( resp.success ){
                                        window.Misc.showAlertBox({
                                            text: resp.message,
                                            type: 'success',
                                            closeTime: 5000
                                        });
                                    }else{
                                        window.Misc.showAlertBox({
                                            text: resp.error,
                                            type: 'alert',
                                            closeTime: 5000
                                        });
                                    }
                                }
                            }
                        });
                    }
                }
            });

            this.acceptConfirm.render();
        },

        /*
        * Get collection from theme
        */
        onGetAttachment: function (e){
            e.preventDefault();

            var ariaExpanded = $(e.currentTarget).attr('aria-expanded');

            if( ariaExpanded == 'false' ){
                this.courseContentList.fetch({
                    data: {themeCourse: this.model.get('codigo_tema_curso')},
                    reset: true
                });
            }
        }

	});

})(jQuery, this, this.document);

/**
* Class DashboardView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.DashboardView = Backbone.View.extend({
        el: '#dashboard-content',
        // template: _.template( ($('#dashboard-list-tpl').html() || '') ),
        events: {
            //
        },
        parameters: {
			dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize: function (opts) {
            var _this = this;

            // extends parameters
            if( opts !== undefined && _.isObject(opts.parameters) ){

                this.parameters = _.extend({}, this.parameters, opts.parameters);
            }

            this.$rowContent = this.$('.tp_row-content');
            this.$wrapDashboard = this.$('#dashboard-list');

            // Events Listeners
			this.listenTo( this.model, 'change', this.render );
			this.listenTo( this.model, 'request', this.loadSpinner);
			this.listenTo( this.model, 'sync', this.responseServer);
        },

        render: function () {
            // Initialize Attributes
            var _this = this,
                attributes = this.model.toJSON();

            $.each(attributes, function(key, value){
                var view = new app.EchartsView({
                    parameters: {
                        data: {
                            title: !_.isUndefined(value['name']) ? value['name'] : key,
                            elementId: key,
                            type: value.type,
                            values: value['data'],
                            colors: value['colors']
                        }
                    }
                });
                // view.render();
                // _this.$el.append( view.render() );
                _this.$wrapDashboard.append( view.render().el );
                view.referenceChartsViews();
            });
        },

        /**
		* fires libraries js and functions
		*/
        ready: function () {
            if( typeof window.initComponent.configEllipsis == 'function' ){
                window.initComponent.configEllipsis();
            }
        },

        /**
		* Load spinner on the request
		*/
		loadSpinner: function ( target, xhr, opts ) {

			window.Misc.setSpinner( this.$rowContent );
		},

        /**
		* response of the server
		*/
		responseServer: function ( target, resp, opts ) {

			window.Misc.removeSpinner({
				'wrap': this.$rowContent,
				'direct': false
			});
		}
    });

})(jQuery, this, this.document);

/**
* Class DiscussionView of Backbone View
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.DiscussionView = Backbone.View.extend({
        el: '#discussion-content',
        tagName: 'article',
        className: 'discussion-post-box',
        template: _.template( ($('#discussion-tpl').html() || '') ),
        templateComments: _.template( ($('#discussion-item-tpl').html() || '') ),
        events: {
            'submit .form-comment-discussion': 'onStoreComment',
            'click .discussion-post-hide': 'onHide',
            'click .post-footer-box .show-user-likes': 'onShowUserLikes'
        },
        parameters: {
            //
        },

        /**
        * Constructor Method
        */
        initialize : function(opts){

            _.bindAll(this, 'beforeRender', 'render', 'afterRender');

            // Extend options parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) ){
                this.parameters = _.extend({}, this.parameters, opts.parameters);
            }

            //Init Attributes
            this.$wrapperPosts = $('#wrapper-posts-discussion');
            this.collectionComments = new app.DiscussionCommentsList();
            this.discussionParticipantsList = new app.DiscussionParticipantsList();
            this.likeList = new app.LikeList();
            this.$modalBase = $('#modal-base-tp');

            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });

            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };
            // Events Listener
            this.listenTo( this.model, 'change:id_discucion', this.render );
            this.listenTo( this.model, "change:contador_comentarios_discucion", this.incrementComments );
            this.listenTo( this.model, 'destroy', this.remove );
            this.listenTo( this.model, 'sync', this.responseServer );
            this.listenTo( this.collectionComments, 'add', this.countNewComment );

            // Events Listener custome
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );
        },

        /*
        * Render View Element
        */
        render: function () {

            this.attributes = this.model.toJSON();

            this.$el.html( this.template(this.attributes ) )

            // link show more
            window.Misc.showMore({'container': this.$containerMore, 'maxlen': 260});

            // overwrite model id attribute
            if( this.model.changed.id_discucion !== undefined ) {
                // Overwrite id attribute of the model
                this.model.idAttribute = 'codigo_discucion';
                this.model.set( {'codigo_discucion': this.model.get('codigo_discucion')}, {'silent':true} );

                // reference to views
                this.renderDiscussionComments();
                this.referenceViews();
            }
        },

        /**
        * Fires before of run render function
        */
        beforeRender: function () {
            //
        },

        /**
        * Fires before of run render function
        */
        afterRender: function () {
            this.ready();
        },

        /**
        * fires libraries js
        */
        ready: function () {

            var _this = this;

            // trigger libraries
            if( _.has($.fn, 'foundation') ) {
            	$(document).foundation('abide', 'reflow');
            }

            // reload plugins
            if( typeof window.initComponent.initConfigForm == 'function' )
            	window.initComponent.initConfigForm();
        },

        /**
        * Reference to views
        */
        referenceViews: function () {

            this.$wrapperParticipants = this.$('#participant-discussion');
            this.$formComment = this.$('.form-comment-discussion');
            this.$commentsList = this.$('.comments-discussion-list');
            this.$dataCountComments = this.$('.data-count-comments');
            this.$containerMore = this.$('.container-more');
            this.$likeLink = this.$('.post-footer-box .TPlikelink');

            this.$countLikes = this.$('.post-footer-box .data-count-likes');

            this.$el.find('.discussion-comments-box').slideToggle(100);
            this.$el.find('.comments-discussion-list').slideToggle(100);

            // instance of user participants discussion view
            this.discussionParticipantsListView = new app.DiscussionParticipantsListView({
                el: this.$wrapperParticipants,
                collection: this.discussionParticipantsList,
                parameters: {
                    'discussion': this.model.get('codigo_discucion')
                }
            });

            //to render like link for post
            this.likeLinkView = new app.LikeView({
                el: this.$likeLink,
                collection: this.likeList,
                attributes: {
                    'data-srcparams': this.model.get('srcparams')
                }
            });
            this.likeLinkView.$countLikes = this.$countLikes;

            // to render view of the comment list
            this.viewComments = new app.DiscussionCommentListView({
                el: this.$commentsList,
                collection: this.collectionComments,
                parameters: {
                    fecha_discusion: this.model.get('fecha_discusion'),
                    unique_view: true,
                    dataFilter: {
                        'codigo_discucion': this.model.get('codigo_discucion')
                    }
                }
            });

            if( !this.collectionComments.length ){
                this.viewComments.render();
                this.viewComments.trigger('getdata');
                return;
            }
        },

        /*
        * Remove View Element
        */
        remove: function(){

            var _this = this;
            this.$el.fadeOut('normal', function (){
                _this.$el.remove();
            });
            url = document.url + this.attributes['origin']['url_origen'];
            return window.Misc.redirect(url);
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {

            window.Misc.setSpinner( this.$el );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts) {

            window.Misc.removeSpinner({
                'wrap': this.$el,
                'direct': true
            });
        },

        /**
        * hides discussion post
        */
        onHide: function (e) {
            e.preventDefault();

            var _this = this,
            	cancelConfirm = new app.ConfirmWindow({
            		model: this.model,
	                parameters: {
	                    template: _.template($("#discussion-confirm-hide-tpl").html() || ""),
	                    titleConfirm: "Eliminar Entrada"
	                }
	            });

            cancelConfirm.render();
        },

        /**
        * show user likes
        */
        onShowUserLikes: function (e) {
            e.preventDefault();

            // to render view user likes
            this.viewUserLikes = new window.app.UserLikesListView({
                attributes: {
                    'data-srcparams': this.model.get('srcparams')
                }
            });
            this.$modalBase.find('.content-modal').html( this.viewUserLikes.render().el );
            this.$modalBase.find('.content-modal').append( this.viewUserLikes.$wrapViewMore );

            this.$modalBase.foundation('reveal','open');
        },

        /**
        * Count the new commnet
        */
        countNewComment: function () {
            var count = parseInt( this.model.get('contador_comentarios_discucion') );
            count++;

            this.model.set( {'contador_comentarios_discucion': count} );
        },

        /**
        *  increment comments value
        */
        incrementComments: function (model, value) {
            this.$dataCountComments.html( value );
        },

        /**
        * Event for store a comment
        */
        onStoreComment: function (e) {
            e.preventDefault();

            var data = window.Misc.formToJson( e.target );

            data.texto_comentario_discucion = window.Misc.stripTags(data.texto_comentario_discucion, 'a');
            data.texto_comentario_discucion = data.texto_comentario_discucion.replace(/(\&nbsp;|<[a-z\?\!\/]([a-z0-9\_\:\.])*(\s[^>]*)?(>|$))/gi, ' $&');
            data.texto_comentario_discucion = window.Misc.urlWrapLink(data.texto_comentario_discucion);

            this.collectionComments.trigger('store', data, e.target);
        },

        /**
        * render info Discussion Comments
        */
        renderDiscussionComments: function (model, value, opts) {

            this.$('#discussion-posts-wrap').html( this.templateComments(this.model.toJSON()) );
            this.ready();
        }
    });

})(jQuery, this, this.document);

/**
* Class DiscussionCommentItemView of Backbone View
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.DiscussionCommentItemView = Backbone.View.extend({

        tagName: 'article',
        className: 'user-comment',
        template: _.template( ($('#comment-discussion-tpl').html() || '') ),
        events: {
            //
        },

        /**
        * Constructor Method
        */
        initialize : function(){

            //Init Attributes
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };

            // Events Listener
            this.listenTo( this.model, "change", this.render );
            this.listenTo( this.model, 'destroy', this.remove );
            this.listenTo( this.model, 'request', this.loadSpinner );
            this.listenTo( this.model, 'sync', this.responseServer );
        },

        /*
        * Render View Element
        */
        render: function () {

            var attributes = this.model.toJSON();
            this.$el.html( this.template(attributes) );

            //Initialize Reference to elements
            this.$containerMore = this.$('.container-more');

            // link show more
            window.Misc.showMore({'container': this.$containerMore, 'maxlen': 150});

            return this;
        },

        /*
        * Remove View Element
        */
        remove: function(){
            var _this = this;
            this.$el.fadeOut('normal', function (){
                _this.$el.remove();
            });
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {

            window.Misc.setSpinner( this.$el );
        },

        /**
        * response of the server
        */
        responseServer: function (model, resp, opts) {

            var $formComment = this.$el.parents('.discussion-comments-box').find('.form-comment-discussion');

            // response success or error
            var text = !resp.success ? resp.errors: '',
                type = resp.success ? 'success' : 'alert';


            if( _.isObject(resp.errors) ){

                var listError = '<ul>';

                $.each(resp.errors, function(field, item) {
                     listError += '<li>'+ item[0] +'</li>';
                });
                listError += '</ul>';

                text = listError;
            }

            var config = {
                'text': text,
                'type': type
            };
            _.extend( this.configAlert, config );

            //complete proccess
            window.Misc.removeSpinner({
                'wrap': this.$el,
                'direct': true,
                'callback': (function (conf, re, $formReset) {
                    return function () {

                        if( !re.success )
                            window.Misc.showAlertBox( conf );

                        if( re.success ){
                            $formReset[0].reset();
                            $formReset.find(':submit').removeClass('disabled');
                        }
                    }
                })(this.configAlert, resp, $formComment)
            });
        }
    });

})(jQuery, this, this.document);

/**
* Class DiscussionCommentListView of Backbone View
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.DiscussionCommentListView = Backbone.View.extend({

        className: 'comments-discussion-list',
        templateBtnMore: _.template( ($('#btn-view-more-tpl').html() || '') ),
        events: {
        },
        parameters: {
            dataFilter: {
                codigo_discucion: '',
                unique_view: false
            }
        },

        /**
        * Constructor Method
        */
        initialize : function(opts){

            _.bindAll(this, 'showMore');

            // Extend options parameters
            if( opts !== undefined && _.isObject(opts.parameters) ){
                this.parameters = _.extend({},this.parameters, opts.parameters);
            }

            //Init Attributes
            this.$wrapViewMore = $( this.templateBtnMore() );
            this.$spinnerComments = $('<div>').attr('id','spinner-load-comments');

            // Events Listener
            this.listenTo( this.collection, 'add', this.addOne );
            this.listenTo( this.collection, 'reset', this.addAll );
            this.listenTo( this.collection, 'store', this.storeOne );
            this.listenTo( this.collection, 'request', this.loadSpinner);
            this.listenTo( this.collection, 'sync', this.responseServer);
            // this.listenTo( this.collection, 'all', this.render);

            this.$wrapViewMore.on( 'click', '.btn-view-more', this.showMore);

            this.on('getdata', this.getFirstData);
            this.collection.setSorting('id_comentario', '1');
        },

        /*
        * Render View Element
        */
        render: function(){
            if(!this.parameters['unique_view']){
                this.$el.slideToggle('normal');
            }
            this.$el.parent().append( this.$wrapViewMore );
        },

        /**
        * Render view comment by model
        * @param Object commentDiscussionModel Model instance
        */
        addOne: function (commentDiscussionModel) {

            var view = new app.DiscussionCommentItemView({
                model: commentDiscussionModel
            });

            if( commentDiscussionModel.isNew() || commentDiscussionModel.changed.id_comentario !== undefined ) {
                //anteponer
                this.$el.prepend( view.render().el );
            }else{
                //adjuntar
                this.$el.append( view.render().el );
            }
        },

        /**
        * Render all view comment of the collection
        */
        addAll: function () {

            this.$el.html('');
            this.collection.forEach( this.addOne, this );
        },

        /**
        * stores a forum comment
        * @param form element
        */
        storeOne: function ( data, form ) {
            this.collection.create( data, {patch:true, wait:true} );
            $(form).find(':submit').addClass('disabled');

        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function ( target, xhr, opts ) {

            this.$elmSpinner = this.$wrapViewMore;

            if( target instanceof Backbone.Collection ){
                this.$spinnerComments.appendTo( this.$elmSpinner );
            }else{
                this.$spinnerComments.prependTo( this.$elmSpinner );
            }

            window.Misc.setSpinner( this.$elmSpinner );
        },

        /**
        * response of the server
        */
        responseServer: function ( target, resp, opts ) {
            //complete process
            window.Misc.removeSpinner({
                'wrap': this.$elmSpinner,
                'direct': false,
                'callback': (function ($spinner) {
                    return function () {
                        $spinner.remove();
                    };
                })(this.$spinnerComments)
            });

            if( this.collection.state.currentPage >= this.collection.state.lastPage){
                this.$wrapViewMore.hide();
            }else{
                this.$wrapViewMore.show();
            }
        },

        /**
        * get reset data
        *
        */
        getFirstData: function  (dataFilter) {

            dataFilter || (dataFilter = {});

            _.extend(this.parameters.dataFilter, dataFilter);

            this.$wrapViewMore.hide();
            this.collection.getFirstPage( {reset:true, data: this.parameters.dataFilter} );
        },

        /**
        * Show more comments
        */
        showMore: function (e) {
            e.preventDefault();

            if( this.collection.hasNextPage() ){
                this.collection.getNextPage( {wait:true, data: this.parameters.dataFilter} );
            }
        }
   });

})(jQuery, this, this.document);

/**
* Class DiscussionItemView extends of Backbone View
* @author TuProyecto || Desarrollador : @krobing
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.DiscussionItemView = Backbone.View.extend({

        tagName: 'article',
        className: 'discussion-post-box',
        template: _.template( ($('#discussion-item-tpl').html() || '') ),
        events: {
            'submit .form-comment-discussion': 'onStoreComment',
            // 'click .discussion-post-hide': 'onHide',
            'click .show-comment-field': 'onShowField'
        },
        parameters: {
            readonly: false
        },

        /**
        * Constructor Method
        */
        initialize : function(opts){

            // Extend options parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) ){
                this.parameters = _.extend({}, this.parameters, opts.parameters);
            }

            //Init attributes & references
            this.$wrapperPosts = $('#wrapper-posts-discussion');
            this.collectionComments = new app.DiscussionCommentsList();
            this.$modalBase = $('#modal-base-tp');

            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };

            // Events Listener
            this.listenTo( this.model, "change", this.render );
            this.listenTo( this.model, "change:contador_comentarios_discucion", this.incrementComments );
            this.listenTo( this.model, 'destroy', this.remove );
            this.listenTo( this.model, 'sync', this.responseServer );
            this.listenTo( this.collectionComments, 'add', this.countNewComment );
        },

        /*
        * Render View Element
        */
        render: function () {

            if( this.model.id === undefined || this.model.changed.contador_comentarios_discucion !== undefined )
                return this;

            var attributes = this.model.toJSON();
            attributes.readonly = this.parameters.readonly;

            this.$el.html( this.template(attributes) )

            this.$formComment = this.$('.form-comment-discussion');
            this.$commentsList = this.$('.comments-discussion-list');

            this.$dataCountComments = this.$('.data-count-comments');
            this.$containerMore = this.$('.container-more');

            // link show more
            window.Misc.showMore({'container': this.$containerMore, 'maxlen': 260});

            // to render view of the comment list
            this.viewComments = new window.app.DiscussionCommentListView({
                el: this.$commentsList,
                collection: this.collectionComments,
                parameters: {
                    dataFilter: {
                        'codigo_discucion': this.model.get('codigo_discucion')
                    }
                }
            });

            return this;
        },

        /**
        * Show comment field
        */
        onShowField: function (e) {

            e.preventDefault();

            this.showField();
            this.$formComment.find('.comment-discussion').focus();
        },
        /**
        * Show comments
        */
        showField: function () {
            this.$el.find('.discussion-comments-box').slideToggle(100);
            if( !this.collectionComments.length ){
                this.viewComments.render();
                this.viewComments.trigger('getdata');
                return;
            }

            this.viewComments.render();
        },

        /*
        * Remove View Element
        */
        remove: function(){

            var _this = this;
            this.$el.fadeOut('normal', function (){
                _this.$el.remove();
            });
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {

            window.Misc.setSpinner( this.$el );
        },

        /**
        * response of the server
        */
        responseServer: function (target, resp, opts) {

            // response success or error
            var text = !resp.success ? resp.errors: '',
                type = resp.success ? 'success' : 'alert';


            if( _.isObject(resp.errors) ){

                var listError = '<ul>';

                $.each(resp.errors, function(field, item) {
                     listError += '<li>'+ item[0] +'</li>';
                });
                listError += '</ul>';

                text = listError;
            }

            var config = {
                'text': text,
                'type': type
            };
            _.extend( this.configAlert, config );

            //complete proccess
            window.Misc.removeSpinner({
                'wrap': this.$wrapperPosts,
                'direct': false,
                'callback': (function (conf, re, $wrap) {
                    return function () {
                        $wrap.find('#spinner-load-posts').remove();

                        if( !re.success )
                            window.Misc.showAlertBox( conf );

                        if( re.success ){
                        	$wrap.find('#spinner-load-posts').remove();
                        }
                    }
                })(this.configAlert, resp, this.$wrapperPosts)
            });
        },

        /**
        * hides discussion post
        */
        onHide: function (e) {
            e.preventDefault();

            var _this = this,
            	cancelConfirm = new app.ConfirmWindow({
            		model: this.model,
	                parameters: {
	                    template: _.template($("#discussion-confirm-hide-tpl").html() || ""),
	                    titleConfirm: "Eliminar Entrada"
	                }
	            });

            cancelConfirm.render();
        },

        /**
        * Count the new commnet
        */
        countNewComment: function () {
            var count = parseInt( this.model.get('contador_comentarios_discucion') );
            count++;

            this.model.set( {'contador_comentarios_discucion': count} );
        },

        /**
        *  increment comments value
        */
        incrementComments: function (model, value) {
            this.$dataCountComments.html( value );
        },

        /**
        * Event for store a comment
        */
        onStoreComment: function (e) {
            e.preventDefault();

            var data = window.Misc.formToJson( e.target );

            data.texto_comentario_discucion = window.Misc.stripTags(data.texto_comentario_discucion, 'a');
            data.texto_comentario_discucion = data.texto_comentario_discucion.replace(/(\&nbsp;|<[a-z\?\!\/]([a-z0-9\_\:\.])*(\s[^>]*)?(>|$))/gi, ' $&');
            data.texto_comentario_discucion = window.Misc.urlWrapLink(data.texto_comentario_discucion);

            this.collectionComments.trigger('store', data, e.target);
        }
    });

})(jQuery, this, this.document);

/**
* Class DiscussionListView extends of Backbone View
* @author TuProyecto || Desarrollador : @krobing
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.DiscussionListView = Backbone.View.extend({

        el: '#wrapper-posts-discussion',
        templateBtnMore: _.template( ($('#btn-view-more-tpl').html() || '') ),
        events: {
            //
        },
        parameters: {
            readonly: false,
        	formDiscussion: '',
        	postsWrap: '#discussion-posts-wrap',
            dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize : function(opts){
            _.bindAll(this, 'showMore');

            // Extend options parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) ){
                this.parameters = _.extend({}, this.parameters, opts.parameters);
            }

            //Init attributes and references
            this.$wrapViewMore = $( this.templateBtnMore() );
            this.$postsWrap = this.$( this.parameters['postsWrap'] );

            this.$textDiscussion = this.$('#texto_discucion');
            this.$noResults = this.$('.no-results-filter');
            this.$spinnerPosts = $('<div>').attr('id','spinner-load-posts');
            this.pageOld = this.collection.state.currentPage;

            // Events Listener
            this.listenTo( this.collection, 'add', this.addOne );
            this.listenTo( this.collection, 'reset', this.addAll );
            this.listenTo( this.collection, 'store', this.storeOne );
            this.listenTo( this.collection, 'request', this.loadSpinner);
            this.listenTo( this.collection, 'sync', this.responseServer);
            this.listenTo( this.collection, 'all', this.render);

            // customize events
            this.on('getdata', this.getFirstData);
            this.$wrapViewMore.on( 'click', '.btn-view-more', this.showMore);

            this.trigger('getdata');
        },

        /*
        * Render View Element
        */
        render: function(){

            if( this.collection.length )
                this.$noResults.css('display', 'none');

            this.$el.append( this.$wrapViewMore );

            // renference to elements
            this.$formDiscussion = this.$(this.parameters['formDiscussion']);

            // delegate events
            var delegatesEvents = {};
            delegatesEvents[ 'submit '+ this.parameters['formDiscussion'] ] = 'onStore';
            this.delegateEvents(delegatesEvents);

            return this;
        },

        /**
        * get reset data
        *
        */
        getFirstData: function  (dataFilter, replace) {
            dataFilter || (dataFilter = {});
			replace || (replace = false);

            this.$wrapViewMore.hide();

			if(replace) {
				this.parameters.dataFilter = dataFilter;
			}else{
				_.extend( this.parameters.dataFilter, dataFilter );
			}

			this.collection.getFirstPage( {reset:true, data:_.clone(this.parameters.dataFilter)} );
			this.pageOld = this.collection.state.currentPage;
        },

        /**
        * Render view comment by model
        * @param Object discussionModel Model instance
        */
        addOne: function (discussionModel) {

            var view = new app.DiscussionItemView({
                model: discussionModel,
                parameters: {
                    readonly: this.parameters.readonly
                }
            });

            if( discussionModel.isNew() ) {
                this.$postsWrap.prepend( view.render().el );
            }else{
                this.$postsWrap.append( view.render().el );
            }
        },

        /**
        * Render all view comment of the collection
        */
        addAll: function () {

            this.$postsWrap.html('');
            this.collection.forEach( this.addOne, this );
        },

        /**
        * stores a forum comment
        * @param form element
        */
        storeOne: function ( data ) {

            this.collection.create( data, {patch:true, wait:false} );
            this.$formDiscussion.find(':submit').addClass('disabled');
            // window.Misc.setSpinner( this.$formDiscussion );
        },

        /**
        * Store posts
        */
        onStore: function (e) {
            e.preventDefault();

            var data = window.Misc.formToJson( e.target );


            // extend with data filters
            _.extend(data, this.parameters.dataFilter);

            data.texto_discucion = window.Misc.stripTags( data.texto_discucion, 'a' );
            data.texto_discucion = data.texto_discucion.replace(/(\&nbsp;|<[a-z\?\!\/]([a-z0-9\_\:\.])*(\s[^>]*)?(>|$))/gi, ' $&');
            data.texto_discucion = window.Misc.urlWrapLink( data.texto_discucion );

            this.collection.trigger('store', data);
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function ( target, xhr, opts ) {

            this.$noResults.css('display', 'none');

            this.$elmSpinner = this.$wrapViewMore;

            if( target instanceof Backbone.Collection ){

                this.$spinnerPosts.appendTo( this.$elmSpinner );
            }else{

                this.$spinnerPosts.prependTo( this.$elmSpinner );
            }

            window.Misc.setSpinner( this.$elmSpinner );
        },

        /**
        * response of the server
        */
        responseServer: function ( target, resp, opts ) {

            if( !target.length )
                this.$noResults.fadeIn('fast');

            // complete process
            window.Misc.removeSpinner({
                'wrap': this.$elmSpinner,
                'direct': false,
                'callback': (function ($formDiscussion, $elSpinner) {
                    return function () {
                        $formDiscussion.find( '[name="texto_discucion"]' ).val('');
                        $formDiscussion.find(':submit').removeClass('disabled');
                        $elSpinner.remove();
                    };
                })(this.$formDiscussion, this.$spinnerPosts)
            });

            if( this.collection.state.currentPage >= this.collection.state.lastPage){
                this.$wrapViewMore.hide();
            }else{
                this.$wrapViewMore.show();
            }
        },

        /**
        * Show more discussion program
        */
        showMore: function (e) {
            e.preventDefault();

            if( this.collection.hasNextPage() ){
                this.collection.getNextPage( {wait:true, data: this.parameters['dataFilter']} );
            }
        }
   });

})(jQuery, this, this.document);

/**
* Class EditingView extends of Backbone View
* @author TuProyecto || Desarrollador : @danielortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.EditingView = Backbone.View.extend({

        el: '#project-content',
        events: {
            'click .edit-field': 'onOpenEditForm'
        },
        parameters: {
            callback: null
        },
        renderTo: null,

        /**
        * Constructor Method
        */
        initialize : function(opts) {

            _.bindAll(this, 'beforeRender', 'render', 'afterRender');

            // extend parameters
            if(!_.isUndefined(opts) && _.isObject(opts.parameters))
                this.parameters = $.extend({}, this.parameters, opts.parameters);

            //Init Attributes
            this.editForms = {
                'form-textarea': {'nameView': 'textareaEditView', 'nameClassView': 'TextareaEditView', 'renderTo': '#edit-textarea-container .field-editing'},
                'form-select': {'nameView': 'selectEditView', 'nameClassView': 'SelectEditView', 'renderTo': '#edit-select-container .field-editing'},
                'form-datepicker': {'nameView': 'datepickerEditView', 'nameClassView': 'TypeFieldEditView', 'renderTo': '#edit-datepicker-container .field-editing'},
                'form-number': {'nameView': 'numberEditView', 'nameClassView': 'TypeFieldEditView', 'renderTo': '#edit-number-container .field-editing'},
                'form-text': {'nameView': 'textEditView', 'nameClassView': 'TypeFieldEditView', 'renderTo': '#edit-text-container .field-editing'}
            };

            var _this = this;

            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });

            // Events Listener
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );

        },

        /*
        * Render View Element
        */
        render: function() {

            $(this.el).off('click', '.edit-field');
            this.delegateEvents({
                'click .edit-field': 'onOpenEditForm'
            });

            return this;
        },

        /**
        * Fires before of run render function
        */
        beforeRender: function () {
            //
        },

        /**
        * Fires before of run render function
        */
        afterRender: function () {
            //
        },

        /**
        * open edit form
        */
        onOpenEditForm: function (e) {
            e.preventDefault();

            var nameFormTmpl = '',
                $editField = $(e.currentTarget),
                params = {
                    parameters: { callback: this.parameters.callback }
                };

            if( $editField.data('edit-template') ) {
                nameFormTmpl = $editField.data('edit-template');
            }
            this.renderTo = $editField.data('edit-renderto');

            if( $editField.data('edit-attr') ) {
                params['parameters']['attrField'] = $editField.data('edit-attr');
            }

            if( $editField.data('edit-type') ) {
                params['parameters']['typeField'] = $editField.data('edit-type');
            }

            // switch form template
            this.swicthEditForm(nameFormTmpl, params);
        },

        /**
        * switch for edit forms
        * @param String nameForm
        */
        swicthEditForm: function (nameForm, params) {
            nameForm || (nameForm = '');
            params || (params = {});

            var _this = this;

            var toRenderView = {
                'form-textarea' : function() {
                    _this.renderViewToEdit('form-textarea', params);
                },

                'form-select' : function() {
                    _this.renderViewToEdit('form-select', params);
                },

                'form-datepicker' : function() {
                    params['parameters']['typeField'] || (params['parameters']['typeField'] = 'datepicker');
                    _this.renderViewToEdit('form-datepicker', params);
                },

                'form-number' : function() {
                    params['parameters']['typeField'] || (params['parameters']['typeField'] = 'number');
                    _this.renderViewToEdit('form-number', params);
                },

                'default' : function() {
                    params['parameters']['typeField'] || (params['parameters']['typeField'] = 'text');
                    _this.renderViewToEdit('form-text', params);
                }
            };

            if (toRenderView[nameForm]) {
                toRenderView[nameForm]();
            } else {
                toRenderView['default']();
            }
        },

        /**
        * to render edit view
        * @param String nameForm
        * @param Object params
        */
        renderViewToEdit: function (nameForm, params) {
            params || (params = {});

            var config = {
                model: this.model
            };
            _.extend( config, params );

            // if it exists form template
            if( this.editForms[nameForm] ) {

                if( this[this.editForms[nameForm].nameView] instanceof Backbone.View ){
                    this[this.editForms[nameForm].nameView].stopListening();
                    this[this.editForms[nameForm].nameView].undelegateEvents();
                }

                if( window.app[this.editForms[nameForm].nameClassView] !== undefined ) {

                    this[this.editForms[nameForm].nameView] = new window.app[this.editForms[nameForm].nameClassView]( config );
                    // set view inside container
                    if( this.renderTo ) {
                        this.$(this.renderTo).html( this[this.editForms[nameForm].nameView].render().el );
                        this.renderTo = null;

                    }else if( this.editForms[nameForm].renderTo ){
                        this.$(this.editForms[nameForm].renderTo).html( this[this.editForms[nameForm].nameView].render().el );
                    }else {
                        this[this.editForms[nameForm].nameView].render();
                    }

                    // render tags
                    if( typeof this[this.editForms[nameForm].nameView].renderTagsPost == 'function' )
                        this[this.editForms[nameForm].nameView].renderTagsPost();

                    if( typeof this[this.editForms[nameForm].nameView].renderImportTags == 'function' )
                        this[this.editForms[nameForm].nameView].renderImportTags();

                    // fire plugins
                    if( typeof window.initComponent.select2Trigger == 'function' && _.has($.fn, 'select2') ) {
                        window.initComponent.select2Trigger();
                    }

                    if( typeof window.initComponent.datepickerTrigger == 'function' ) {
                        window.initComponent.datepickerTrigger();
                    }

                    this.$(':input[data-inputmask]').inputmask();
                }
            }
        }
    });

})(jQuery, this, this.document);

/**
* Class SelectEditView extends of Backbone View
* @author TuProyecto || Desarrollador : @danielortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

	app.SelectEditView = Backbone.View.extend({

        tagName: 'div',
        className: 'edit-form',
		template: _.template( ($('#edit-form-select-field-tpl').html() || '') ),
		events: {
            'submit #form-edit-select-field': 'onEditForm',
            'change .edit-field-text': 'onEditForm',
            'keydown .edit-field-text': 'revertOnEscape'
		},
		parameters: {
            callback: null,
            attrField: ''
		},

		/**
		* Constructor Method
		*/
		initialize : function(opts) {

			// extend parameters
			if(!_.isUndefined(opts) && _.isObject(opts.parameters))
				this.parameters = $.extend({}, this.parameters, opts.parameters);

			// Events Listener
			this.listenTo( this.model, 'change', this.render );

            // Config alert
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 20000,
                'speedOpen': 500,
                'speedClose': 500
            };
		},

		// view render
		render : function () {
            var attributes = this.model.toJSON();
            attributes['attrField'] = this.parameters.attrField;

            this.$el.html( this.template(attributes) );

            // Initialize references
            this.$editFieldTxt = this.$('.edit-field-text');
            this.$formEdit = this.$('#form-edit-select-field');

            return this;
		},

        /**
        * update user fields
        */
        onEditForm: function (e) {
            e.preventDefault();
            var _this = this;

            // if it is not editing
            if( !this.$el.parents('.editable-item').hasClass('editing') ){
                return;
            }

            // if the value was not modified
            var data = window.Misc.formToJson( this.$formEdit );
            if( data[this.parameters.attrField] == this.model.get(this.parameters.attrField) && this.$formEdit.parsley().isValid() ){
                this.close();
                this.$editFieldTxt.blur();

                return;
            }

            if( this.$formEdit.parsley().isValid() ) {
                this.model.save(data, {patch:false, wait:true, success: function(model, resp, opts){
                    // response success or error
                    var type = resp.success ? 'success' : 'alert',
                        text = resp.success ?
                                    (resp.message !== undefined ? resp.message : '')
                                    : resp.errors;

                    if( _.isObject( resp.errors ) ) {
                        var listError = '<ul>';

                        $.each(resp.errors, function(field, item) {
                             listError += '<li>'+ item[0] +'</li>';
                        });
                        listError += '</ul>';

                        text = listError;
                    }

                    var config = {
                        'text': text,
                        'type': type
                    };
                    _.extend( _this.configAlert, config );

                    if( resp.success ) {
                        if(resp.message) {
                            window.Misc.showAlertBox( _this.configAlert );
                        }

                        // return callback
                        if( ({}).toString.call(_this.parameters.callback).slice(8,-1) === 'Function' )
                            _this.parameters.callback( resp );

                    }else {
                        window.Misc.showAlertBox( _this.configAlert );
                    }
                }});
            }
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function ( target, xhr, opts ) {
            window.Misc.setSpinner( this.$el );
        },

        /**
        * response of server
        */
        responseServer: function ( target, resp, opts ) {
            if( resp.success ) {
                this.close();
            }
        },

        /**
        * revert with scape key
        */
        revertOnEscape: function  (e) {
            if( e.which === 27 ){
                this.close();
                this.$editFieldTxt.blur();
            }
        },

        /**
        * close text edit form
        */
        close: function () {
            this.$el.parents('.editable-item').removeClass('editing');
            this.$editFieldTxt.find('options[value="'+ this.model.get(this.parameters.attrField) +'"]').attr('selected', true);
        }
	});

})(jQuery, this, this.document);

/**
* Class TextareaEditView extends of Backbone View
* @author TuProyecto || Desarrollador : @danielortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

	app.TextareaEditView = Backbone.View.extend({

        tagName: 'div',
        className: 'edit-form',
		template: _.template( ($('#edit-form-textarea-field-tpl').html() || '') ),
		events: {
            'submit #form-edit-textarea-field': 'onEditForm',
            'blur .edit-field-text': 'onEditForm',
            'keydown .edit-field-text': 'revertOnEscape'
		},
		parameters: {
            callback: null,
            attrField: ''
		},

		/**
		* Constructor Method
		*/
		initialize : function(opts) {

			// extend parameters
			if(!_.isUndefined(opts) && _.isObject(opts.parameters))
				this.parameters = $.extend({}, this.parameters, opts.parameters);

			// Events Listener
			this.listenTo( this.model, 'change', this.render );

            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 20000,
                'speedOpen': 500,
                'speedClose': 500
            };
		},

		// view render
		render : function () {
            var attributes = this.model.toJSON();
            attributes['attrField'] = this.parameters.attrField;

            this.$el.html( this.template(attributes) );

            // Initialize references
            this.$editFieldTxt = this.$('.edit-field-text');
            this.$formEdit = this.$('#form-edit-textarea-field');

            return this;
		},

        /**
        * update user fields
        */
        onEditForm: function (e) {
            e.preventDefault();
            var _this = this;

            // if it is not editing
            if( !this.$el.parents('.editable-item').hasClass('editing') ){
                return;
            }

            // if the value was not modified
            var data = window.Misc.formToJson( this.$formEdit );
            if( window.Misc.trim(data[this.parameters.attrField]) == window.Misc.trim(this.model.get(this.parameters.attrField)) && this.$formEdit.parsley().isValid() ){

                this.close();
                this.$editFieldTxt.blur();

                return;
            }

            if( this.$formEdit.parsley().isValid() ) {

                this.model.save(data, {patch:false, wait:true, success: function(model, resp, opts) {
                    // response success or error
                    var type = resp.success ? 'success' : 'alert',
                        text = resp.success ?
                                    (resp.message !== undefined ? resp.message : '')
                                    : resp.errors;

                    if( _.isObject( resp.errors ) ) {
                        var listError = '<ul>';

                        $.each(resp.errors, function(field, item) {
                             listError += '<li>'+ item[0] +'</li>';
                        });
                        listError += '</ul>';

                        text = listError;
                    }

                    var config = {
                        'text': text,
                        'type': type
                    };
                    _.extend( _this.configAlert, config );

                    if( resp.success ) {
                        if(resp.message) {
                            window.Misc.showAlertBox( _this.configAlert );
                        }

                        // return callback
                        if( ({}).toString.call(_this.parameters.callback).slice(8,-1) === 'Function' )
                            _this.parameters.callback( resp );

                    }else {
                        window.Misc.showAlertBox( _this.configAlert );
                    }
                }});

            }
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function ( target, xhr, opts ) {
            window.Misc.setSpinner( this.$el );
        },

        /**
        * response of server
        */
        responseServer: function ( target, resp, opts ) {
            if( resp.success ) {
                this.close();
            }
        },

        /**
        * revert with scape key
        */
        revertOnEscape: function  (e) {
            if( e.which === 27 ){
                this.close();
                this.$editFieldTxt.blur();
            }
        },

        /**
        * close text edit form
        */
        close: function () {
            this.$el.parents('.editable-item').removeClass('editing');
            this.$editFieldTxt.val( this.model.get(this.parameters.attrField) );
            this.$editFieldTxt.trigger('autoresize');
        }
	});

})(jQuery, this, this.document);

/**
* Class TypeFieldEditView extends of Backbone View
* @author TuProyecto || Desarrollador : @danielortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

	app.TypeFieldEditView = Backbone.View.extend({
        tagName: 'div',
        className: 'edit-form',
		template: _.template( ($('#edit-form-type-field-tpl').html() || '') ),
		events: {
            'submit .form-edit-type-field' : 'onEditForm',
            'keydown .edit-field-text'     : 'revertOnEscape'
		},
		parameters: {
            callback: null,
            attrField: '',
			typeField: ''
		},

		/**
		* Constructor Method
		*/
		initialize : function(opts) {
            this.setElement(this.el);

			// extend parameters
			if(!_.isUndefined(opts) && _.isObject(opts.parameters))
				this.parameters = $.extend({}, this.parameters, opts.parameters);

            // delegate events
            if( this.parameters.typeField == 'datepicker' ) {
                this.events['change .edit-field-text'] = 'onEditForm';
                this.events['apply.daterangepicker .edit-field-text'] = 'onEditForm';
            }
            if( this.parameters.typeField != 'datepicker' ) {
                this.events['blur .edit-field-text'] = 'onEditForm';
            }
            this.undelegateEvents();
            this.delegateEvents( this.events );

			// Events Listener
			this.listenTo( this.model, 'change', this.render );

            // Config alert
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 20000,
                'speedOpen': 500,
                'speedClose': 500
            };
		},

		// view render
		render : function () {
            var attributes = this.model.toJSON();
            attributes['attrField'] = this.parameters.attrField;
            attributes['typeField'] = this.parameters.typeField;

            this.$el.html( this.template(attributes) );

            // Initialize references
            this.$editFieldTxt = this.$('.edit-field-text');
            this.$formEdit = this.$('.form-edit-type-field');

            return this;
		},

        /**
        * update user fields
        */
        onEditForm: function (e) {
            e.preventDefault();
            var _this = this;

            // if it is not editing
            if( !this.$el.parents('.editable-item').hasClass('editing') ){
                return;
            }

            // if the value was not modified
            var data = window.Misc.formToJson( this.$formEdit );
            if( window.Misc.trim(data[this.parameters.attrField]) == window.Misc.trim(this.model.get(this.parameters.attrField)) && this.$formEdit.parsley().isValid() ){
                this.close();
                this.$editFieldTxt.blur();

                return;
            }

            if( this.$formEdit.parsley().isValid() ) {
                this.model.save(data, {patch:false, wait:true, success: function(model, resp, opts){
                    // response success or error
                    var type = resp.success ? 'success' : 'alert',
                        text = resp.success ?
                                    (resp.message !== undefined ? resp.message : '')
                                    : resp.errors;

                    if( _.isObject( resp.errors ) ) {
                        var listError = '<ul>';

                        $.each(resp.errors, function(field, item) {
                             listError += '<li>'+ item[0] +'</li>';
                        });
                        listError += '</ul>';

                        text = listError;
                    }

                    var config = {
                        'text': text,
                        'type': type
                    };
                    _.extend( _this.configAlert, config );

                    if( resp.success ) {
                        if(resp.message) {
                            window.Misc.showAlertBox( _this.configAlert );
                        }

                        // return callback
                        if( ({}).toString.call(_this.parameters.callback).slice(8,-1) === 'Function' )
                            _this.parameters.callback( resp );

                    }else {
                        window.Misc.showAlertBox( _this.configAlert );
                    }
                }});
            }
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function ( target, xhr, opts ) {
            window.Misc.setSpinner( this.$el );
        },

        /**
        * response of server
        */
        responseServer: function ( target, resp, opts ) {
            if( resp.success ) {
                this.close();
            }
        },

        /**
        * revert with scape key
        */
        revertOnEscape: function  (e) {
            if( e.which === 27 ){
                this.close();
                this.$editFieldTxt.blur();
            }
        },

        /**
        * close text edit form
        */
        close: function () {
            this.$el.parents('.editable-item').removeClass('editing');
            this.$editFieldTxt.val( this.model.get(this.parameters.attrField) );
            this.$editFieldTxt.trigger('autoresize');
        }
	});

})(jQuery, this, this.document);

/**
* Class AssignmentDetailView extends of Backbone View
* @author TuProyecto || Desarrolladora : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.AssignmentDetailView = Backbone.View.extend({

        el: '#evaluations-content',
        template: _.template( ($('#assigment-detail-tpl').html() || '') ),
        events: {
            'submit #form-assignment-list-jury': 'onAddJury',
            'focusout #email': 'onValidateEmail',
            'keyup #email': 'onKeyUpEmail',
            'keyup #identificacion_evaluador': 'onKeyUpIdentification',
            'focusout #identificacion_evaluador': 'onValidateIdentification',
        },
        parameters: {
            dataFilter: {},
            tab: 'general'
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {
            _.bindAll(this, 'beforeRender', 'render', 'afterRender');

            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) )
                this.parameters = $.extend({}, this.parameters, opts.parameters);

            //Init Attribute
            this.emailOld = '';
            this.assignmentList = new app.AssignmentList();
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 15000,
                'speedOpen': 500,
                'speedClose': 500
            };

            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });

            // Events Listener
            this.listenTo( this.model, 'change', this.render );
            this.listenTo( this.model, 'request', this.loadSpinner );
            this.listenTo( this.model, 'sync', this.responseServer );

            // Events listener custom
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );
        },

        /*
        * Render View Element
        */
        render: function() {

            var attributes = this.model.toJSON();
            attributes.dataFilter = this.parameters['dataFilter'];
            this.$el.html( this.template(attributes) );

            this.$("#error-email").css('display', 'none');
            this.$("#error-identification").css('display', 'none');

            // Initialize attributes
            this.$wrapperJury = this.$('#wrapper-assignment-jury');
            this.$formJury = this.$('#form-assignment-list-jury');
            this.$fldEmail = this.$('#email');

            // overwrite model id attribute
            if( this.model.changed.codigo_usuario !== undefined ) {
                // Overwrite id attribute of the model
                this.model.idAttribute = 'codigo_usuario';
                this.model.set({'codigo_usuario': this.model.get('codigo_usuario')},{'silent':true});
            }
            this.referenceViews();
        },

        /**
        * Fires before of run render function
        */
        beforeRender: function () {
            //
        },

        /**
        * Fires before of run render function
        */
        afterRender: function () {

            this.ready();
        },

        /**
        * fires libraries js
        */
        ready: function () {
            var _this = this;

            // reload plugins
            if(typeof window.initComponent.select2Trigger == 'function' )
                window.initComponent.select2Trigger();

            if( typeof(window.initComponent.datepickerTrigger) == 'function')
                window.initComponent.datepickerTrigger();

            // input mask
            this.$(":input").inputmask();
        },

        /**
        * reference to views
        */
        referenceViews: function () {
            // instance of jury assignment view
            this.assignmentJuryListView = new app.AssignmentJuryListView({
                el: this.$wrapperJury,
                collection: this.assignmentList,
                parameters: {
                    asignacion_especialidad: this.model.get('asignacion_especialidad'),
                    codigo_registro_fase_usuario: this.model.get('codigo_registro_fase_usuario')
                }
            });

            this.assignmentJuryListView.render();
            this.assignmentList.fetch({ data: {'register':this.model.get('codigo_registro_fase_usuario')}, reset:true });
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
             window.Misc.setSpinner( this.$el );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {

            window.Misc.removeSpinner({
                'wrap': this.$el,
                'direct': true
            });
        },

        /**
        * add jury to the assignment evaluation
        */
        onAddJury: function (e) {
            e.preventDefault();
            var data = window.Misc.formToJson(e.target);


            // evaluate the form using generic validaing
            if( !validator.checkAll($(e.target)) )
                return false;
            
            if (data.email) {

                // validate email exits
                $.when(this.onValidateEmail()).done(function (resp) {

                    if (resp.success) this.assignmentList.trigger('store', data, $(e.target));
                }.bind(this));

            } else if (data.identificacion_evaluador) {

                // validate email exits
                $.when(this.onValidateIdentification()).done(function (resp) {

                    if (resp.success) this.assignmentList.trigger('store', data, $(e.target));
                }.bind(this));

            }
        },

        /**
         * Validate identification
         */

        onValidateIdentification: function(e) {
            var _this = this,
                $elField = e !== undefined ? $(e.currentTarget) : this.$('#identificacion_evaluador'),
                identification = $elField.val(),
                sendData = {
                    'identification': identification
                };

            return this.validateIdentification(sendData, function (respState, respAlert, resp) {

                window.Misc.removeSpinner({
                    'wrap': _this.$formJury,
                    'direct': true
                });

                if( !respState && identification !== "" ){
                    validator.mark($elField, 'La identificación ingresada no existe');
                }else{
                    validator.unmark($elField);
                }

                // this.emailOld = email;
            });

        },

        validateIdentification: function(sendData, callback) {
            var _this = this,
                respReturn = true,
                configAlert = this.configAlert,
                _data = {
                    'identification': ''
                };

            if( _.isObject(sendData) )
                _.extend(_data, sendData);

            window.Misc.setSpinner(_this.$formJury);
            return $.get(document.url + Route.route('usuario.valid.identification'), _data, function (resp) {
                if( resp.success !== undefined ) {

                    var type = resp.success ? 'success' : 'alert',
                        text = resp.success ?
                            (resp.message !== undefined ? resp.message : '')
                            : resp.errors;

                    if( _.isObject(resp.errors) ){

                        var listError = '<ul>';

                        $.each(resp.errors, function(field, item) {
                            listError += '<li>'+ item[0] +'</li>';
                        });
                        listError += '</ul>';

                        text = listError;
                    }

                    var conf = {
                        'text': text,
                        'type': type
                    };

                    _.extend(configAlert, conf);

                    if (!resp.success) {

                        respReturn = false;
                    }
                }

                if( typeof callback == 'function' ){
                    callback.call(null, respReturn, configAlert, resp);
                }
            });

        },

        onKeyUpEmail: function(e) {

          this.$(e.currentTarget).prop("required", true);
          this.$('#identificacion_evaluador').removeAttr("required");
          this.$('#identificacion_evaluador').removeClass('parsley-error');
          this.$('.parsley-errors-list').remove();

          validator.unmark(this.$('#identificacion_evaluador'));
        },

        onKeyUpIdentification: function(e) {

            this.$(e.currentTarget).prop("required", true);
            this.$('#email').removeAttr("required");
            this.$('#email').removeClass('parsley-error');
            this.$('.parsley-errors-list').remove();

            validator.unmark(this.$('#email'));
        },

        /**
        * validate email
        */
        onValidateEmail: function (e) {

            var _this = this,
                $elField = e !== undefined ? $(e.currentTarget) : this.$('#email'),
                email = $elField.val(),
                sendData = {
                    'email': email
                };

            return this.validateEmail(sendData, function (respState, respAlert, resp) {

                window.Misc.removeSpinner({
                    'wrap': _this.$formJury,
                    'direct': true
                });

                if( !respState && email !== "" ){
                    validator.mark($elField, 'El email ingresado no existe');
                }else if (respState) {
                    validator.unmark($elField);
                }

                this.emailOld = email;
            });
        },

        /**
        * validate E-mail of the team project
        * @param String email
        * @return Array | [Boolean, Object]
        */
        validateEmail: function (sendData, callback) {

            var _this = this,
                respReturn = true,
                configAlert = this.configAlert,
                _data = {
                    'email': ''
                };

            if( _.isObject(sendData) )
                _.extend(_data, sendData);

            if( window.Misc.isEmail(_data['email']) ) {

                window.Misc.setSpinner(_this.$formJury);
                return $.get(document.url + Route.route('usuario.valid.email'), _data, function (resp) {

                    if( resp.success !== undefined ) {

                        var type = resp.success ? 'success' : 'alert',
                            text = resp.success ?
                                   (resp.message !== undefined ? resp.message : '')
                                   : resp.errors;

                        if( _.isObject(resp.errors) ){

                            var listError = '<ul>';

                            $.each(resp.errors, function(field, item) {
                                 listError += '<li>'+ item[0] +'</li>';
                            });
                            listError += '</ul>';

                            text = listError;
                        }

                        var conf = {
                            'text': text,
                            'type': type
                        };

                        _.extend(configAlert, conf);

                        if (!resp.success) {

                            respReturn = false;
                        }
                    }

                    if( typeof callback == 'function' ){
                        callback.call(null, respReturn, configAlert, resp);
                    }
                });
            }
        },

        /*
        * clean fields View Element
        */
        cleanfields: function(){

            this.$('#email').val('');
            this.$('#codigo_usuario').val('');
        }
   });

})(jQuery, this, this.document);

/**
* Class AssignmentJuryItemView of Backbone View
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.AssignmentJuryItemView = Backbone.View.extend({

        tagName: 'tr',
        template: _.template( ($('#assignment-jury-item-tpl').html() || '') ),
        events: {
            'click .remove-jury': 'onRemove',
            'click .edit-jury': 'onEdit'
        },
        parameters: {
            asignacion_especialidad: false
        },

        /**
        * Constructor Method
        */
        initialize : function(opts){
             _.bindAll(this, 'beforeRender', 'render', 'afterRender');

            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) )
                this.parameters = $.extend({}, this.parameters, opts.parameters);

            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });

            //Init Attributes

            // Events Listener
            this.listenTo( this.model, "change", this.render );
            this.listenTo( this.model, 'destroy', this.remove );
            this.listenTo( this.model, 'request', this.loadSpinner );
            this.listenTo( this.model, 'sync', this.responseServer );

            // Events Listener custome
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );
        },

        /*
        * Render View Element
        */
        render: function () {

            if( this.model.id !== undefined ) {
                var attributes = this.model.toJSON();
                attributes.asignacion_especialidad = this.parameters.asignacion_especialidad

                this.$el.html( this.template(attributes) );
            }

            return this;
        },

        /**
        * Fires before of run render function
        */
        beforeRender: function () {
            //
        },

        /**
        * Fires before of run render function
        */
        afterRender: function () {

            this.ready();
        },

        /**
        * fires libraries js
        */
        ready: function () {
            var _this = this;

            // reload plugins
            if(typeof window.initComponent.select2Trigger == 'function' )
                window.initComponent.select2Trigger();

            if( typeof(window.initComponent.datepickerTrigger) == 'function')
                window.initComponent.datepickerTrigger();

            // input mask
            this.$(":input").inputmask();
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {

            window.Misc.setSpinner( this.$el );
        },

        /**
        * response server
        * @param Object res
        */
        responseServer: function ( model, resp, opts) {
            var _this = this;

            // response success or error
            var type = resp.success ? 'success' : 'alert',
                txt = resp.success ?
                    (resp.message !== undefined ? resp.message : '...')
                    : resp.errors;

            if( _.isObject( resp.errors ) ){

                var listError = '<ul>';

                $.each(resp.errors, function(field, item) {
                     listError += '<li>'+ item[0] +'</li>';
                });
                listError += '</ul>';

                txt = listError;
            }
            //complete proccess
            if( resp.success !== undefined ){
                if( resp.success ){
                    new PNotify({
                        title: 'Procesando..',
                        text:  txt,
                        type: 'success',
                        addclass: "stack-custom2"
                    });
                }else{
                   new PNotify({
                        title: 'Error!',
                        text: txt
                    });
                }
            }

            //complete proccess
            window.Misc.removeSpinner({
                'wrap': this.$el,
                'direct': false
            });
        },

        /*
        * Remove View Element
        */
        remove: function(){
            var _this = this;
            this.$el.fadeOut('slow', function (){
                $(this).remove();
            });
        },

        /**
        * Remove element
        */
        onRemove: function (e) {
            e.preventDefault();

            this.model.destroy({
                'processData': true,
                wait: true,
                patch: true,
                data: {
                    '_token': $('meta[name="csrf-token"]').attr('content'),
                    codigo_asignacion_jurado: this.model.get('codigo_asignacion_jurado'),
                    codigo_usuario: this.model.get('codigo_usuario')
                }
            });
        },

        /**
        * Edit element
        */
        onEdit: function (e) {

            e.preventDefault();
            var data = {};
            data.codigo_asignacion_jurado = this.model.get('codigo_asignacion_jurado');
            data.codigo_usuario = this.model.get('codigo_usuario');
            data.lugar_evaluacion = this.$('#lugar_evaluacion_'+this.model.get('codigo_asignacion_jurado')).val();
            data.fecha_evaluacion = this.$('#fecha_evaluacion_'+this.model.get('codigo_asignacion_jurado')).val();
            data.codigo_especialidad = this.$('#codigo_especialidad_'+this.model.get('codigo_asignacion_jurado')).val();

            this.model.save( data, {patch: true, wait:true} );
        }

    });

})(jQuery, this, this.document);


/**
* Class AssignmentJuryListView extend of Backbone View
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.AssignmentJuryListView = Backbone.View.extend({
        tagName: 'table',
        events: {
            //
        },
        parameters: {
            asignacion_especialidad: false
        },

        /**
        * Constructor Method
        */
        initialize : function(opts){
            _.bindAll(this, 'beforeRender', 'render', 'afterRender');

            // Extend options parameters
            if( opts !== undefined && _.isObject(opts.parameters) ){
                this.parameters = _.extend({}, this.parameters, opts.parameters);
            }

            // Initialize attributes
            this.$formData = null;

            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });

            // Events Listener
            this.listenTo( this.collection, 'add', this.addOne );
            this.listenTo( this.collection, 'reset', this.addAll );
            this.listenTo( this.collection, 'request', this.loadSpinner );
            this.listenTo( this.collection, 'sync', this.responseServer );

            // custom events listener
            this.listenTo( this.collection, 'store', this.storeOne );

             // Events Listener custome
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );
        },

        /*
        * Render View Element
        */
        render: function(){

            var attributes = {},
                _this = this;

            // initialize reference to element
            this.$noResults = this.$('.no-results-filter');

            return this;
        },

        /**
        * Fires before of run render function
        */
        beforeRender: function () {
            //
        },

        /**
        * Fires before of run render function
        */
        afterRender: function () {

            this.ready();
        },

        /**
        * fires libraries js
        */
        ready: function () {

            // reload plugins
            if(typeof window.initComponent.select2Trigger == 'function' )
                window.initComponent.select2Trigger();

            if( typeof(window.initComponent.datepickerTrigger) == 'function')
                window.initComponent.datepickerTrigger();
        },

        /**
        * Render view comment by model
        * @param Object AssignmentModel Model instance
        */
        addOne: function (AssignmentModel) {
            var view = new app.AssignmentJuryItemView({
                model: AssignmentModel,
                parameters: {
                    asignacion_especialidad: this.parameters.asignacion_especialidad
                }
            });

            this.$el.find('tbody').append( view.render().el );

            this.ready();
        },

        /**
        * Render all view jury of the collection
        */
        addAll: function () {

            this.$el.find('tbody').html('');
            this.collection.forEach( this.addOne, this );
        },

        /**
        * stores a assignment jury
        * @param form element
        */
        storeOne: function ( data, $formData ) {
            data || (data = {});

            var _this = this;

            if( $formData.length ) this.$formData = $formData;

            data['codigo_registro_fase_usuario'] = this.parameters['codigo_registro_fase_usuario'];
            this.collection.create(data, {patch:true, wait:true});
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function ( target, xhr, opts ) {

            this.$noResults.css('display', 'none');

            if( target instanceof Backbone.Collection )
                window.Misc.setSpinner( this.$el.find('table') );
        },

        /**
        * response of the server
        */
        responseServer: function ( target, resp, opts ) {

            if( target instanceof Backbone.Collection && !target.length ){
                this.$noResults.fadeIn('fast');
            }else {
                this.$noResults.css('display', 'none');
            }

            // response success or error
            var type = resp.success ? 'success' : 'alert',
                txt = resp.success ?
                    (resp.message !== undefined ? resp.message : '...')
                    : resp.errors;

            if( _.isObject( resp.errors ) ) {

                var listError = '<ul>';

                $.each(resp.errors, function(field, item) {
                     listError += '<li>'+ item[0] +'</li>';
                });
                listError += '</ul>';

                txt = listError;
            }

            //complete proccess
            if( resp.success !== undefined ){
                if( resp.success ){

                    if( this.$formData ){
                        this.clearForm( this.$formData );
                    }
                }
            }

            // remove spinner
            window.Misc.removeSpinner({
                'wrap': this.$el,
                'direct': false
            });
        },

        /**
        * clean form
        * @param Object | jQuery $formReset
        */
        clearForm: function ($formReset) {

            $formReset[0].reset();
        }
   });

})(jQuery, this, this.document);






/**
* Class AssignmentListView extends of Backbone View
* @author TuProyecto || Desarrolladora : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.AssignmentListView = Backbone.View.extend({

        el: '#evaluations-content',
        template: _.template( ($('#list-assignment-tpl').html() || '') ),
        events: {
            'click .btn-search': 'search',
            'click .btn-clear': 'clear',
            'change .select-program': 'onProgram'
        },
        parameters: {
            dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {
            _.bindAll(this, 'beforeRender', 'render', 'afterRender');

            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) )
                this.parameters = $.extend({}, this.parameters, opts.parameters);

            //Init Attribute

            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });

            // Events Listener

            // Events Listener custome
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );

        },

        /*
        * Render View Element
        */
        render: function() {

            var attributes = {};
            this.$el.html( this.template(attributes) );

            // Initialize attributes
            this.$assignmentsSearchTable = this.$('#evaluation-search-table');
            this.$searchordenpEntrepreneurship = this.$('#emprendimiento');
            this.$searchordenpProgram = this.$('#program');
            this.$searchordenpPhase = this.$('#phase');
            this.$searchordenNumber = this.$('#number_register');
            this.$searchMail = this.$('#email_evaluator');
            this.$searchDocument = this.$('#documento_usuario');
            this.$searchAssignment = this.$('#slcAsign');

            this.referenceViews();
        },

        /**
        * Fires before of run render function
        */
        beforeRender: function () {
            //
        },

        /**
        * Fires before of run render function
        */
        afterRender: function () {

            this.ready();
        },

        /**
        * fires libraries js
        */
        ready: function () {

            var _this = this;

            // reload plugins
            if(typeof window.initComponent.select2Trigger == 'function' )
                window.initComponent.select2Trigger();

            if( typeof(window.initComponent.datepickerTrigger) == 'function')
                window.initComponent.datepickerTrigger();
        },

        /**
        * reference to views
        */
        referenceViews: function () {

            var _this = this;
            this.assignmentsSearchTable = this.$assignmentsSearchTable.DataTable({
                dom:"<'row'<'col-sm-5'i><'col-sm-7'p>>" +
                    "<'row'<'col-sm-12'tr>>" +
                    "<'row'<'col-sm-5'i><'col-sm-7'p>>",
                processing: true,
                serverSide: true,
                language: window.Misc.dataTableES(),
                ajax: {
                    url: window.Misc.urlFull( Route.route('evaluacion.asignacion.index') ),
                    data: function( data ) {
                        data.number_register = _this.$searchordenNumber.val();
                        data.emprendimiento = _this.$searchordenpEntrepreneurship.val();
                        data.program = _this.$searchordenpProgram.val();
                        data.phase = _this.$searchordenpPhase.val();
                        data.mail = _this.$searchMail.val();
                        data.identification_user = _this.$searchDocument.val();
                        data.assignment = _this.$searchAssignment.val();
                    }
                },
                columns: [
                    { data: 'numero_registro_convocatoria', name: 'numero_registro_convocatoria' },
                    { data: 'nombre_usuario', name: 'nombre_usuario' },
                    { data: 'nombre_convocatoria', name: 'nombre_convocatoria' },
                    { data: 'nombre_fase', name: 'nombre_fase' },
                    { data: 'codigo_registro', name: 'codigo_registro' },

                ],
                order: [
                    [ 0, 'desc' ]
                ],
                columnDefs: [
                    {
                        targets: [4],
                        orderable: false,
                        width: '5%',
                        searchable: false,
                        render: function ( data, type, full, row ) {
                            return '<a href="' + window.Misc.urlFull(Route.route('evaluacion.asignacion.show', {asignacion: full.codigo_registro})) + '" title="Ver" class="btn btn-default btn-xs text-center"><i class="fa fa-list-alt"></i></a>';
                        }
                    }
                ]
            });
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
             window.Misc.setSpinner( this.$el );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {

            window.Misc.removeSpinner({
                'wrap': this.$el,
                'direct': true
            });
        },

        search: function(e) {
            e.preventDefault();
            this.assignmentsSearchTable.ajax.reload();
        },

        clear: function(e) {
            e.preventDefault();

            this.$searchordenpEntrepreneurship.val('');
            this.$searchordenpProgram.val('');
            this.$searchordenpPhase.val('');
            this.$searchordenNumber.val('');
            this.$searchMail.val('');
            this.$searchDocument.val('');
            this.$searchAssignment.val('');

            this.assignmentsSearchTable.ajax.reload();
        },

        /**
        * on filter program
        */
        onProgram: function (e) {
            e.preventDefault();
            if($(e.currentTarget).val() != null){
                $.ajax({
                    data:{program: $(e.currentTarget).val() },
                    url: window.Misc.urlFull( Route.route('convocatoria.fase.index')),
                    type: 'get',
                    success: function (data) {
                        $('#phase').html('');
                        $('#phase').append($('<option></option>').text('Seleccione una fase').val(0));
                        //recorremos con el metodo each el objeto
                        $.each(data, function(i) {
                            console.log(i);
                            //Con los parametros que recibimos en nuestro objeto convocatoria creamos las opciones
                            $('#phase').append("<option value=\""+data[i].codigo_fase+"\">"+data[i].nombre_fase+"<\/option>");
                        });
                    }
                });
            }
        }
   });

})(jQuery, this, this.document);

/**
* Class EvaluationDetailView extends of Backbone View
* @author TuProyecto || Desarrolladora : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.EvaluationDetailView = Backbone.View.extend({

        el: '#evaluations-content',
        template: _.template( ($('#evaluation-detail-tpl').html() || '') ),
        events: {
            'click .btn-search': 'search',
            'click .btn-clear': 'clear',
            'click .data-export': 'onFilterExport'
        },
        parameters: {
            dataFilter: {},
            tab: 'general'
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {
            _.bindAll(this, 'beforeRender', 'render', 'afterRender');

            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) )
                this.parameters = $.extend({}, this.parameters, opts.parameters);

            //Init Attribute

            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });

            // Events Listener
            this.listenTo( this.model, 'change', this.render );
            // this.listenTo( this.model, 'request', this.loadSpinner );
            this.listenTo( this.model, 'sync', this.responseServer );

            // Events Listener custome
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );

        },

        /*
        * Render View Element
        */
        render: function() {

            var attributes = this.model.toJSON();
            attributes.dataFilter = this.parameters['dataFilter'];
            this.$el.html( this.template(attributes) );

            this.dataFilter = this.parameters.dataFilter;
            this.dataFilter.evaluation = this.model.get('codigo_evaluacion_emprendimiento');

            // Initialize attributes
            this.$evaluationsSearchTable = this.$('#evaluation-list-search-table');
            this.$searchordenpEntrepreneurship = this.$('#emprendimiento');
            this.$searchordenpEmail = this.$('#email');
            this.$searchordenpEvaluated = this.$('#evaluated');
            this.$searchordenNumber = this.$('#number_register');
            this.$searchordenpDateAssignment = this.$('#fecha_asignacion');
            this.$searchordenpDateEvaluation = this.$('#fecha_evaluacion');
            this.$searchordenSortby = this.$('#sortby');
            this.$searchordenScoring = this.$('#scoring');
            this.$searchordenSortby_2 = this.$('#sortby_2');
            this.$searchordenScoring_2 = this.$('#scoring_2');

            this.$formFilters = this.$('#form-assignment-filter');

            // overwrite model id attribute
            if( this.model.changed.codigo_evaluacion_emprendimiento !== undefined ) {
                // Overwrite id attribute of the model
                this.model.idAttribute = 'codigo_evaluacion_emprendimiento';
                this.model.set( {'codigo_evaluacion_emprendimiento': this.model.get('codigo_evaluacion_emprendimiento')}, {'silent':true} );
                // reference to views
                this.referenceViews();
            }
            // this.clear();
        },

        /**
        * Fires before of run render function
        */
        beforeRender: function () {
            //
        },

        /**
        * Fires before of run render function
        */
        afterRender: function () {

            this.ready();
        },

        /**
        * fires libraries js
        */
        ready: function () {
            var _this = this;

            // reload plugins
            if(typeof window.initComponent.select2Trigger == 'function' )
                window.initComponent.select2Trigger();

            if( typeof(window.initComponent.datepickerTrigger) == 'function')
                window.initComponent.datepickerTrigger();
        },

        /**
        * reference to views
        */
        referenceViews: function () {

            var _this = this;
            this.evaluationsSearchTable = this.$evaluationsSearchTable.DataTable({
                dom:"<'row'<'col-sm-5'i><'col-sm-7'p>>" +
                    "<'row'<'col-sm-12'tr>>" +
                    "<'row'<'col-sm-5'i><'col-sm-7'p>>",
                processing: true,
                serverSide: true,
                language: window.Misc.dataTableES(),
                ajax: {
                    url: window.Misc.urlFull( Route.route('evaluacion.asignacion.index') ),
                    data: function( data ) {
                        data.evaluation = _this.model.get('codigo_evaluacion_emprendimiento');
                        data.emprendimiento = _this.$searchordenpEntrepreneurship.val();
                        data.email = _this.$searchordenpEmail.val();
                        data.evaluated = _this.$searchordenpEvaluated.val();
                        data.number_register = _this.$searchordenNumber.val();
                        data.fecha_asignacion = _this.$searchordenpDateAssignment.val();
                        data.fecha_evaluacion = _this.$searchordenpDateEvaluation.val();
                        data.sortby = _this.$searchordenSortby.val();
                        data.scoring = _this.$searchordenScoring.val();
                        data.sortby_2 = _this.$searchordenSortby_2.val();
                        data.scoring_2 = _this.$searchordenScoring_2.val();
                    }
                },
                columns: [
                    { data: 'numero_registro_convocatoria', name: 'numero_registro_convocatoria' },
                    { data: 'nombre_usuario_proyecto', name: 'nombre_usuario_proyecto' },
                    { data: 'nombre_usuario', name: 'nombre_usuario' },
                    { data: 'correo_electronico', name: 'correo_electronico' },
                    { data: 'fecha_asignacion_jurado', name: 'fecha_asignacion_jurado' },
                    { data: 'fecha_resultado_evaluacion', name: 'fecha_resultado_evaluacion' },
                    { data: 'puntaje_total_eval_emprendi', name: 'puntaje_total_eval_emprendi' }
                ],
                order: [
                    [ 5, 'asc' ]
                ],
                columnDefs: [
                    {
                        targets: 0,
                        width: '10%'
                    },
                    {
                        targets: 2,
                        render: function ( data, type, full, row ) {
                            return data + ' <br>' + full.correo_electronico;
                        }
                    },
                    {
                        targets: 3,
                        visible: false
                    },
                    {
                        targets: [4],
                        width: '10%'
                    },
                    {
                        targets: [5,6],
                        width: '10%'
                    }
                ],
                fnRowCallback: function( row, data ) {
                    if ( data.evaluation == true ) {
                        $(row).css( {"color":"#3FC1A5"} );
                    }
                }
            });
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
             window.Misc.setSpinner( this.$el );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {

            window.Misc.removeSpinner({
                'wrap': this.$el,
                'direct': true
            });
        },

        search: function(e) {
            e.preventDefault();
            this.evaluationsSearchTable.ajax.reload();
        },

        clear: function(e) {
            e.preventDefault();

            this.$searchordenpEntrepreneurship.val('');
            this.$searchordenpEmail.val('');
            this.$searchordenpEvaluated.val('');
            this.$searchordenpDateAssignment.val('');
            this.$searchordenpDateEvaluation.val('');
            this.$searchordenNumber.val('');
            this.$searchordenSortby.val('');
            this.$searchordenScoring.val('');
            this.$searchordenSortby_2.val('');
            this.$searchordenScoring_2.val('');

            this.evaluationsSearchTable.ajax.reload();
        },

        /**
        * on filter export
        */
        onFilterExport: function (e) {
            e.preventDefault();
            data = window.Misc.formToJson(this.$formFilters);
            data.evaluation = this.model.get('codigo_evaluacion_emprendimiento');
            window.Misc.redirect( window.Misc.urlFull( Route.route( 'evaluacion.exportar', data) ) );
        }
   });

})(jQuery, this, this.document);

/**
* Class EvaluationListView extends of Backbone View
* @author TuProyecto || Desarrolladora : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.EvaluationListView = Backbone.View.extend({

        el: '#evaluations-content',
        template: _.template( ($('#list-evaluation-tpl').html() || '') ),
        events: {
            // 'click .btn-search': 'search',
            // 'click .btn-clear': 'clear'
        },
        parameters: {
            dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {
            _.bindAll(this, 'beforeRender', 'render', 'afterRender');

            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) )
                this.parameters = $.extend({}, this.parameters, opts.parameters);

            //Init Attribute

            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });

            // Events Listener

            // Events Listener custome
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );

        },

        /*
        * Render View Element
        */
        render: function() {

            var attributes = {};
            this.$el.html( this.template(attributes) );

            // Initialize attributes
            this.$evaluationsSearchTable = this.$('#evaluations-list-search-table');

            // overwrite model id attribute
            this.referenceViews();
        },

        /**
        * Fires before of run render function
        */
        beforeRender: function () {
            //
        },

        /**
        * Fires before of run render function
        */
        afterRender: function () {

            this.ready();
        },

        /**
        * fires libraries js
        */
        ready: function () {

            var _this = this;

            // reload plugins
            if(typeof window.initComponent.select2Trigger == 'function' )
                window.initComponent.select2Trigger();

            if( typeof(window.initComponent.datepickerTrigger) == 'function')
                window.initComponent.datepickerTrigger();
        },

        /**
        * reference to views
        */
        referenceViews: function () {

            var _this = this;
            this.evaluationsSearchTable = this.$evaluationsSearchTable.DataTable({
                dom:"<'row'<'col-sm-5'i><'col-sm-7'p>>" +
                    "<'row'<'col-sm-12'tr>>" +
                    "<'row'<'col-sm-5'i><'col-sm-7'p>>",
                processing: true,
                serverSide: true,
                language: window.Misc.dataTableES(),
                ajax: {
                    url: window.Misc.urlFull( Route.route('evaluacion.index') ),
                    data: function( data ) {
                        //
                    }
                },
                columns: [
                    { data: 'nombre_convocatoria', name: 'nombre_convocatoria' },
                    { data: 'nombre_evaluacion_emprendimiento', name: 'nombre_evaluacion_emprendimiento' },
                    { data: 'contador_asignados', name: 'contador_asignados' },
                    { data: 'contador_evaluados', name: 'contador_evaluados' },
                    { data: 'pendientes', name: 'pendientes' },

                ],
                order: [
                    [ 1, 'desc' ], [ 2, 'desc' ]
                ],
                columnDefs: [
                    {
                        targets: [0],
                        width: '30%',
                        searchable: false,
                        render: function ( data, type, full, row ) {
                            return '<a href="'+ window.Misc.urlFull( Route.route('evaluacion.show', {evaluacion: full.codigo_evaluacion_emprendimiento }) )  +'">' + data + '</a>';

                        }
                    }
                ]
            });
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
             window.Misc.setSpinner( this.$el );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {

            window.Misc.removeSpinner({
                'wrap': this.$el,
                'direct': true
            });
        },

        search: function(e) {
            e.preventDefault();

            this.evaluationsSearchTable.ajax.reload();
        },

        clear: function(e) {
            e.preventDefault();

            this.evaluationsSearchTable.ajax.reload();
        }
   });

})(jQuery, this, this.document);

/**
* Class EventBenefitItemView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

	app.EventBenefitItemView = Backbone.View.extend({
        tagName: 'li',
        templateThemeCourse: _.template( ($('#item-benefits-tpl').html() || '') ),
        templateConfirm: _.template( ($('#confirm-remove-benefit-tpl').html() || '') ),
		events: {
            'click .remove-theme': 'onModalConfirm'
		},
		parameters: {
		   //
		},

		/**
		* Constructor Method
		*/
		initialize : function(opts) {

			// extend parameters
			if(!_.isUndefined(opts) && _.isObject(opts.parameters))
				this.parameters = $.extend({}, this.parameters, opts.parameters);

			// Events Listener
			this.listenTo( this.model, 'change', this.render );
            this.listenTo( this.model, 'remove', this.remove );
            this.listenTo( this.model, 'sync', this.responseServer);
		},

		// view render
		render : function () {
			var attributes = this.model.toJSON();
			this.$el.html( this.templateThemeCourse(attributes) );

			return this;
		},

        /**
		* fires libraries js and functions
		*/
        ready: function () {
            // init component
            if( typeof window.initComponent.configEllipsis == 'function' ){
                window.initComponent.configEllipsis();
            }
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
            window.Misc.setSpinner( this.$el );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {

            window.Misc.removeSpinner({
                wrap: this.$el,
                direct: false
            });
        },

        /**
        * remove DOM element
        */
        remove: function () {
            this.$el.fadeOut('fast', function() {
                this.$el.remove();
            }.bind(this));
        },

        /*
        * Modal Confirm
        */
        onModalConfirm: function (e) {
            e.preventDefault();
            e.stopPropagation();

            var _this = this;

            if( this.acceptConfirm instanceof Backbone.View ) {
                this.acceptConfirm.stopListening();
                this.acceptConfirm.undelegateEvents();
            }

            this.acceptConfirm = new app.ConfirmWindow({
                model: this.model,
                parameters: {
                    template: this.templateConfirm,
                    titleConfirm: "Confirmación",
                    onConfirm: function () {
                        this.model.destroy({
                            success: function (model, resp) {
                                // complete proccess
                                window.Misc.removeSpinner({
                                    'wrap': this.$el,
                                    'direct': false
                                });

                                // response success or error
                                var type = resp.success ? 'success' : 'alert',
                                    text = resp.success ?
                                        (resp.message !== undefined ? resp.message : '...')
                                        : resp.errors;

                                if( _.isObject( resp.errors ) ){

                                    var listError = '<ul>';

                                    $.each(resp.errors, function(field, item) {
                                         listError += '<li>'+ item[0] +'</li>';
                                    });
                                    listError += '</ul>';

                                    text = listError;
                                }

                                //complete proccess
                                if( resp.success !== undefined ){
                                    if( resp.success ){
                                        window.Misc.showAlertBox({
                                            text: resp.message,
                                            type: 'success',
                                            closeTime: 5000
                                        });
                                    }else{
                                        window.Misc.showAlertBox({
                                            text: resp.error,
                                            type: 'alert',
                                            closeTime: 5000
                                        });
                                    }
                                }
                            }
                        });
                    }
                }
            });
            this.acceptConfirm.render();
        }
	});

})(jQuery, this, this.document);

/**
* Class EventBenefitsListView extends of Backbone View
* @author TuProyecto || Desarrolladora : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.EventBenefitsListView = Backbone.View.extend({
        events: {
            'submit #form-add-benefits-event' : 'onAddBenefitToEvent',
        },
        parameters: {
            dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {
            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) )
                this.parameters = $.extend({}, this.parameters, opts.parameters);

            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 20000,
                'speedOpen': 500,
                'speedClose': 500
            };

            // Reference to elements
            this.$wrapperBenefits = this.$('.to_do');

            // Events Listener
			this.listenTo( this.collection, 'add', this.addOne );
			this.listenTo( this.collection, 'reset', this.addAll );
			this.listenTo( this.collection, 'sync', this.responseServer);
            this.listenTo( this.collection, 'request', this.loadSpinner );
        },

        /*
        * Render View Element
        */
        render: function() {
            this.$formAddBenefitss = this.$('#form-add-benefits-event');
        },

        /**
		* Render view comment by model
		* @param Object benefit Model instance
		*/
		addOne: function (benefit) {

            var view = new app.EventBenefitItemView({
				model: benefit
			});

			this.$wrapperBenefits.append( view.render().el );
		},

        /**
		* Render all view Course of the collection
		*/
		addAll: function () {
			this.$wrapperBenefits.html('');
			this.collection.forEach( this.addOne, this );
		},

        /**
        * add new development activity
        */
        onAddBenefitToEvent: function (e) {
            e.preventDefault();

            var _this = this,
                data = window.Misc.formToJson(this.$formAddBenefitss);
                data['codigo_evento'] = this.model.get('codigo_evento');

            if(data.codigo_beneficio_evento){
                this.collection.create(data, {wait: true, success: function(model, resp, opts){

                    // response success or error
                    var type = resp.success ? 'success' : 'alert',
                        text = resp.success ?
                            (resp.message !== undefined ? resp.message : '...')
                            : resp.errors;

                    if( _.isObject( resp.errors ) ){

                        var listError = '<ul>';

                        $.each(resp.errors, function(field, item) {
                             listError += '<li>'+ item[0] +'</li>';
                        });
                        listError += '</ul>';

                        text = listError;
                    }

                    var config = {
                        'text': text,
                        'type': type
                    }
                    _.extend(_this.configAlert, config);

                    //complete proccess
                    if( resp.success !== undefined ){
                        if( resp.success ){
                            window.Misc.showAlertBox( _this.configAlert );
                            this.resetFields();
                        }else{
                            this.collection.remove(model);
                            window.Misc.showAlertBox( _this.configAlert );
                        }
                    }
                }.bind(this)});
            }else{
                window.Misc.showAlertBox( {text: 'Debe seleccionar un beneficio', type: 'alert'} );
            }
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
            window.Misc.setSpinner( this.$wrapperBenefits );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {

            //complete proccess
            window.Misc.removeSpinner({
                'wrap': this.$wrapperBenefits,
                'direct': false
            });
        },

        /**
		* reset form fields
		* @param parentForm Element
		*/
		resetFields: function (parentForm) {
			// reset inputs
            this.$('#codigo_beneficio_evento').select2('val', '');
		}
   });

})(jQuery, this, this.document);

/**
* Class EventBenefitWindow extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.EventBenefitWindow = Backbone.View.extend({
        el: '#modal-form',
        template: _.template( ($('#confirm-assist-control-tpl').html() || '') ),
        events: {
            'submit #form-modal-all': 'onSubmit',
            'click .cancel-action': 'onModalDestroy'
		},
        parameters: {
            title: '',
            data: {},
            dataTableView: '',
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {

            // extends attributtes
            if( opts !== undefined && _.isObject(opts.parameters) ){
                this.parameters = _.extend({}, this.parameters, opts.parameters );
            }

            // Events Listeners
			this.listenTo( this.collection, 'add', this.addOne );
			this.listenTo( this.collection, 'reset', this.addAll );
			this.listenTo( this.collection, 'request', this.loadSpinner);
            this.listenTo( this.collection, 'sync', this.responseServer);

            this.collection.fetch( {data: this.parameters.data, reset: true });
        },

        /*
        * Render View Element
        */
        render: function() {
            var attributes = this.model.toJSON();

            this.$el.find('.modal-title').html(this.parameters.title);
            this.$el.find('.content-modal').html(this.template( attributes ));
            this.$el.modal("show").removeAttr('tabindex');

            // Init attributes
            this.$formModal = this.$('#form-modal-all');
            this.$postsWrap = this.$('#benefits-assist-control-event');

            return this;
        },

        /**
		* Render view comment by model
		* @param Object benefitModel Model instance
		*/
		addOne: function (benefitModel) {

		    if (benefitModel) {
                var view = new app.EventBenefitModalItemView({
                    model: benefitModel
                });

                this.$postsWrap.append( view.render().el );
            } else {
                this.$postsWrap.html( window._tp.messages.notBeneficie );
            }

            // reload plugins
            if( typeof window.initComponent.icheckTrigger == 'function' && _.has($.fn, 'iCheck')){
                window.initComponent.icheckTrigger();
            }
        },

        /**
         * Render all view Benefit of the collection
         */
        addAll: function () {
            this.$postsWrap.html('');
            this.collection.length > 0 ?
                this.collection.forEach( this.addOne, this )
            :
                this.addOne(false)
        },

        /**
         * Load spinner on the request
         */
        loadSpinner: function ( target, xhr, opts ) {
            window.Misc.setSpinner( this.$el );
        },

        /**
         * response of the server
         */
        responseServer: function ( target, resp, opts ) {
            window.Misc.removeSpinner({
                'wrap': this.$el
            });
        },

        /**
         * Submit benefits by assits control
         * @param {*} e
         */
        onSubmit: function (e) {
            e.preventDefault();

            var _this = this,
                data = window.Misc.formToJson( e.target );
            data = _.extend(data, this.parameters.data);

            this.model.save( data, {wait: true,
                success: function (model, resp) {
                    // complete proccess
                    window.Misc.removeSpinner({
                        'wrap': this.$el,
                        'direct': false
                    });

                    _this.$el.modal().off();
                    _this.$el.modal("hide");

                    // response success or error
                    var type = resp.success ? 'success' : 'alert',
                        text = resp.success ?
                            (resp.message !== undefined ? resp.message : '...')
                            : resp.errors;

                    if( _.isObject( resp.errors ) ){

                        var listError = '<ul>';

                        $.each(resp.errors, function(field, item) {
                            listError += '<li>'+ item[0] +'</li>';
                        });
                        listError += '</ul>';

                        text = listError;
                    }

                    //complete proccess
                    if( resp.success !== undefined ){
                        if( resp.success ){
                            _this.parameters.dataTableView.ajax.reload()

                            window.Misc.showAlertBox({
                                text: resp.message,
                                type: 'success',
                                closeTime: 5000
                            });
                        }else{
                            window.Misc.showAlertBox({
                                text: resp.error,
                                type: 'alert',
                                closeTime: 5000
                            });
                        }
                    }
                }
            });
        },

        onModalDestroy: function (e){
            this.$el.modal().off();
        }
   });

})(jQuery, this, this.document);

/**
* Class EventBenefitModalItemView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.EventBenefitModalItemView = Backbone.View.extend({
        tagName: 'li',
        className: 'benefit-list',
        template: _.template( ($('#benefits-assist-control-event-tpl').html() || '') ),
        events: {
            //
        },
        parameters: {
            dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize: function (opts) {
            // extends parameters
            if( opts !== undefined && _.isObject(opts.parameters) ) {

                this.parameters = _.extend({}, this.parameters, opts.parameters);
            }

            // Events Listener
			this.listenTo( this.model, "change", this.render );
        },

        /*
        * Render View Element
        */
        render: function () {
            var attributes = this.model.toJSON();
            console.log('Entro');
            this.$el.html( this.template(attributes) );

            return this;
        }
    });

})(jQuery, this, this.document);

/**
* Class EventCreateEditView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.EventCreateEditView = Backbone.View.extend({
        el: '#events-content',
        templateGuest: _.template( ($('#guest-event-grid-tpl').html() || '') ),
        template: _.template( ($('#participants-event-grid-tpl').html() || '') ),
        templateButtonsAction: _.template( ($('#buttons-action-tpl').html() || '') ),
        templateButtonsActionCertificate: _.template( ($('#button-actions-certificate').html() || '') ),
        templateConfirmRemove: _.template( ($('#confirm-remove-assist-tpl').html() || '') ),
        templateConfirm: _.template( ($('#confirm-assist-tpl').html() || '') ),
        templateCreateBenefit: _.template( ($('#create-benefit-event-tpl').html() || '') ),
        templateAssistControl: _.template( ($('#assist-control-event-grid-tpl').html() || '') ),
        templateConfirmInvitation: _.template( ($('#confirm-invitation-event-tpl').html() || '') ),
        templateRemoveInvitation: _.template( ($('#confirm-remove-invitation-tpl').html() || '') ),
        templateConfirmSendUsersInvitationAll: _.template( ($('#confirm-send-users-invitation-all-tpl').html() || '') ),
        events: {
            'click .btn-clear': 'clear',
            'click .btn-search': 'search',
            'submit #form-event': 'addEvent',
            'click .invitation': 'onInvitationRemove',
            'click .round-button': 'onAddOrganizer',
            'click .confirm-turn': 'onConfirmAssist',
            'click .confirm-assist': 'onConfirmInvitation',
            'change #numero_sesion': 'searchAssistControl',
            'click #twitter-tab': 'onRenderViewTabTwitter',
            'apply.daterangepicker #fecha_evento': 'onDate',
            'click #facebook-tab': 'onRenderViewTabFacebook',
			'click .btn-create-benefit': 'onModalBenefitCreate',
            'click .btn-clear-assist-control': 'clearAssistControl',
            'click .btn-clear-user-invitation': 'clearUserInvitation',
            'click .btn-clear-user-responsable' : 'clearUserResponsable',
            'click .btn-add-user-responsable' : 'onAddUserResponsable',
            'click .btn-search-user-invitation': 'searchUserInvitation',
            'click .btn-add-user-organizer': 'onAddPrincipalOrganizer',
            'click  .btn-clear-user-organizer': 'onClearPrincipalOrganizer',
            'click .btn-certificate' : 'onCertificate',
            'submit #form-guest-event': 'sendUserInvitationAll',
        },
        parameters: {
            haveBenefits: 0
        },

        /**
        * Constructor Method
        */
        initialize: function(opts){
            _.bindAll(this, 'beforeRender', 'render', 'afterRender', 'onCertificate');

            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) )
                this.parameters = $.extend({}, this.parameters, opts.parameters);

            //Init Attribute
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };

            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });

            if(this.model.id){
                // Init Models
                this.benfit = new app.BenefitEventModel();
                this.organizer = new app.OrganizerModel();

                // Init Collections
                this.eventBenfitsList = new app.EventBenefitsList();
                this.eventSessionsList = new app.EventSessionsList();
                this.eventSessionsList.fetch( {data: {event: this.model.get('codigo_evento')}} );
            }

            // Events Listener
            this.listenTo( this.model, 'request', this.loadSpinner );
            this.listenTo( this.model, 'sync', this.responseServer );

            // Events listener custom
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );
        },

        /*
        * Render View Element
        */
        render: function() {
            var attributes = this.model.toJSON();
            // Reference to elements
            this.$formCreate = this.$('#form-event');
            this.$modalComponent = $('#modal-base-create');
            this.$wrapperOrganizers = this.$('#wrapper-render-organizers');
            this.$wrapperImgToCrop = this.$('#wrap-event-uploader-tocrop');
            this.$wrapperEventSessions = this.$('#wrapper-render-sessions');
            this.$wrapperEventBenefits = this.$('#wrapper-render-benefits');
            this.$searchOrganizerId = this.$('#id_organizador_filter_data');
            this.$searchOrganizerName = this.$('#organizador_filter_data');
            this.$gridSearchTableOrganizer = this.$('#organizer-search-table');
            this.$btnCertificate = this.$('.btn-certificate');

            this.referenceViews();

            if (attributes.codigo_evento !== undefined) {
                this.renderTableOrganizer();
                this.renderTableUserResponsable();
            }
            this.ready();
        },

        /**
        * fires libraries js
        */
        ready: function () {
            // reload plugins
            if( typeof window.initComponent.select2Trigger == 'function' ){
                window.initComponent.select2Trigger();
            }

            if( typeof(window.initComponent.autosizeTrigger) == 'function')
                window.initComponent.autosizeTrigger();

            if( typeof window.initComponent.icheckTrigger == 'function' ){
                window.initComponent.icheckTrigger();
            }

            if(typeof window.initComponent.multiselectTrigger == 'function' ){
                window.initComponent.multiselectTrigger();
            }

            // input mask
            this.$(":input").inputmask();
        },

        /**
        * Fires before of run render function
        */
        beforeRender: function () {
            //
        },

        /**
        * Fires before of run render function
        */
        afterRender: function () {

            // render uploader and cropper of image
            this.setImgUploaderCrop();
        },

        /**
        * reference to views
        */
        referenceViews: function () {

            if(this.model.id){
                // Render view Organizers event
                this.eventOrganizerView = new app.EventOrganizerView({
                    el: this.$wrapperOrganizers,
                    model: this.model,
                    collection: this.collection
                });

                this.eventOrganizerView.render();

                // Render view Channels
                if( this.$('#section-channel-content').length > 0 ){
                    // Render multiselect channel content
                    this.channelContentView = new app.ChannelContentView({
                        el: this.$('#section-channel-content'),
                        parameters:{
                            id_contenido: this.model.get('codigo_evento'),
                            tipo_contenido: window._tp.getModule['calendar']
                        }
                    });
                }

                // Render view Participants event
                this.$('#participants-event-grid').html( this.template() );
                this.$searchEmail = this.$('#correo_electronico');
                this.$searchIdentification = this.$('#identificacion_usuario');
                this.$gridSearchTable = this.$('#participants-event-search-table');
                this.renderParticipants();

                this.eventSeoView = new app.EventSeoView({
                    model: this.model
                });
                this.eventSeoView.render();

                // Render view Assist control
                this.$('#assist-control-event-grid').html( this.templateAssistControl( {codigo_evento: this.model.get('codigo_evento')} ) );
                this.$searchSessionNumber = this.$('#numero_sesion');
                this.$gridSearchTableAssistControl = this.$('#assist-control-event-search-table');
                this.renderAssistControl();

                // Render view Sessions
                this.eventSessionsListView = new app.EventSessionsListView({
                    el: this.$wrapperEventSessions,
                    model: this.model,
                    collection: this.eventSessionsList
                });

                this.eventSessionsListView.render();

                // Render view Benefits event
                this.eventBenefitsListView = new app.EventBenefitsListView({
                    el: this.$wrapperEventBenefits,
                    model: this.model,
                    collection: this.eventBenfitsList
                });

                this.eventBenefitsListView.render();
                this.eventBenfitsList.fetch( {data: {event: this.model.get('codigo_evento')}} );

                // Render view Guest
                this.$('#guest-event-grid').html( this.templateGuest( {codigo_evento: this.model.get('codigo_evento')} ) );
                this.$searchProgram = this.$('#codigo_convocatoria');
                this.$searchUserResponsableName = this.$('#usuario_responsable_filter_data');
                this.$searchIdentificationUserResponsable = this.$('#id_usuario_responsable_filter_data');
                this.$searchEntityInvitation = this.$('#entidad_filter_data_invitation');
                this.$searchIdentificationEntityInvitation = this.$('#id_entidad_filter_data_invitation');
                this.$searchBirthdate = this.$('#fecha_nacimiento_usuario');
                this.$searchLevelEducation = this.$('#codigo_nivel_educacion');
                this.$searchEmployment = this.$('#codigo_lista_ocupacion');
                this.$searchCity = this.$('#codigo_ciudad_usuario');
                this.$searchLocations = this.$('#codigo_localidad_ciudad');
                this.$searchZone = this.$('#codigo_barrio_localidad');
                this.$searchStratum = this.$('#codigo_estrato');
                this.$searchHousingType = this.$('#codigo_tipo_vivienda');
                this.$searchHeadOfFamily = this.$('#jefe_hogar');
                this.$searchWorkSector = this.$('#codigo_sector_trabajo');
                this.$searchEnterprise = this.$('#enterprise');
                this.$searchSelfDenomination = this.$('#codigo_autodenominacion');
                this.$searchPopulationGroup = this.$('#codigo_grupo_poblacional');
                this.$searchCommunityGroup = this.$('#codigo_grupo_comunitario');
                this.$searchSocialGroup = this.$('#codigo_grupo_social');
                this.$searchDisability = this.$('#disability');
                this.$gridSearchTableGuest = this.$('#guest-event-search-table');
                this.$gridSearchTableUserResponsable = this.$('#user-responsable-search-table');
                this.$sendInvitationAll = this.$('.btn-send-user-invitation-all');
                this.$formGuestEvent = this.$('#form-guest-event');

                this.$sendInvitationAll.hide();

                this.renderGuests();
            }
        },

        renderTableUserResponsable: function() {
            var _this = this;

            this.gridSearchTableUserResponsable = this.$gridSearchTableUserResponsable.DataTable({
                dom:"<'row'<'col-sm-5'i><'col-sm-7'p>>" +
                    "<'row'<'col-sm-12'tr>>" +
                    "<'row'<'col-sm-5'i><'col-sm-7'p>>",
                processing: true,
                serverSide: true,
                language: window.Misc.dataTableES(),
                ajax: {
                    url: window.Misc.urlFull( Route.route('evento.organizerev') ),
                    data: function( data ) {
                        data.codigo_evento     = _this.model.get('codigo_evento');
                        data.responsable = true;
                    }
                },
                columns: [
                    { data: 'nombre_usuario',       name: 'nombre_usuario'      },
                    { data: 'nickname_usuario',     name: 'nickname_usuario'    },
                    { data: 'ciudad',               name: 'ciudad'              },
                    { data: 'codigo_usuario',       name: 'codigo_usuario'      },
                ],
                order: [
                    [ 0, 'desc' ]
                ],
                columnDefs: [
                    {
                        targets : 3 ,
                        visible : false
                    }
                ],
                fnRowCallback: function( row, data ) {
                }
            });
        },

        renderTableOrganizer: function() {
          var _this = this;

            this.gridSearchTableOrganizer = this.$gridSearchTableOrganizer.DataTable({
                retrieve: true,
                paging: false,
                dom:"<'row'<'col-sm-5'i><'col-sm-7'p>>" +
                    "<'row'<'col-sm-12'tr>>" +
                    "<'row'<'col-sm-5'i><'col-sm-7'p>>",
                processing: true,
                serverSide: true,
                language: window.Misc.dataTableES(),
                ajax: {
                    url: window.Misc.urlFull( Route.route('evento.organizerev') ),
                    data: function( data ) {
                        data.codigo_evento = _this.model.get('codigo_evento');
                    }
                },
                columns: [
                    { data: 'nombre_usuario',       name: 'nombre_usuario'      },
                    { data: 'nickname_usuario',     name: 'nickname_usuario'    },
                    { data: 'ciudad',               name: 'ciudad'              },
                ],
                order: [
                    [ 0, 'desc' ]
                ],
            });
        },

        onAddPrincipalOrganizer: function(e) {
            e.preventDefault();

            var data = {};
            var _this = this;

            if (this.$searchOrganizerId.val() &&  this.$searchOrganizerName.val()) {
                data.codigo_evento = this.model.get('codigo_evento');
                data.codigo_organizador = this.$searchOrganizerId.val();
                this.model.save(data, { patch: true, success: function() {
                        _this.gridSearchTableOrganizer.ajax.reload();
                        _this.listenToOnce( _this.model, 'change', _this.render );
                    }
                });
            }
        },

        onClearPrincipalOrganizer: function(e) {
          e.preventDefault();

          this.$searchOrganizerId.val('');
          this.$searchOrganizerName.val('');

          this.gridSearchTableOrganizer.ajax.reload();
        },


        /**
        * Render view tap facebook
        */
        onRenderViewTabFacebook: function () {
            // Tab facebook
            if ( this.socialSeoView instanceof Backbone.View ){
                this.socialSeoView.stopListening();
                this.socialSeoView.undelegateEvents();
            }

            this.socialSeoView = new app.SocialSeoView({
                el: '#tab_facebook',
                model: this.model,
                parameters: {
                    social: 'facebook',
                    fieldimage: 'imagen_facebook',
                    data: {
                        nombre: this.model.get('nombre_facebook'),
                        imagen: this.model.get('imagen_facebook'),
                        descripcion: this.model.get('descripcion_facebook')
                    }
                }
            });
            this.socialSeoView.render();
        },

        /**
        * Render view tap twitter
        */
        onRenderViewTabTwitter: function () {
            if ( this.socialSeoView instanceof Backbone.View ){
                this.socialSeoView.stopListening();
                this.socialSeoView.undelegateEvents();
            }

            // Tab twitter
            this.socialSeoView = new app.SocialSeoView({
                el: '#tab_twitter',
                model: this.model,
                parameters: {
                    social: 'twitter',
                    fieldimage: 'imagen_twitter',
                    data: {
                        nombre: this.model.get('nombre_twitter'),
                        imagen: this.model.get('imagen_twitter'),
                        descripcion: this.model.get('descripcion_twitter')
                    }
                }
            });
            this.socialSeoView.render();
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
            window.Misc.setSpinner( this.$('#section-content') );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {

            window.Misc.removeSpinner({
                wrap: this.$('#section-content'),
                direct: false
            });

            // response success or error
            var type = resp.success ? 'success' : 'alert',
                text = resp.success ?
                        (resp.message !== undefined ? resp.message : '...')
                            : resp.errors;

            if( _.isObject( resp.errors ) ) {

                var listError = '<ul>';

                $.each(resp.errors, function(field, item) {
                     listError += '<li>'+ item[0] +'</li>';
                });
                listError += '</ul>';

                text = listError;
            }

            var conf = {
                'text': text,
                'type': type
            };
            _.extend(this.configAlert, conf);

            //complete proccess
            if( resp.success !== undefined ) {
                if( resp.success ){
                    window.Misc.showAlertBox(this.configAlert);

                    if(resp.redirect){
                        window.Misc.redirect( app.AppRouter.navigate( Route.route('evento.edit',{evento: this.model.get('codigo_evento')}) ) );
                    }
                }else {
                    window.Misc.showAlertBox(this.configAlert);
                    return false;
                }
            }
        },

        /*
         * Add event
        */
        addEvent: function (e) {
            e.preventDefault();
            var data = window.Misc.formToJson( e.target );
            if (data.pago_evento == null) {
                data.pago_evento = false;
            }

            if (data.participacion_evento == null) {
                data.participacion_evento = false;
            }

            this.model.save( data, { wait: true });
        },

        // ===============================================================
		//              start of image uploader crop
		// ===============================================================

		/**
		* set image uploader crop
		*/
		setImgUploaderCrop: function () {
			var _this = this;

			this.$wrapperImgToCrop.imageUploaderCrop({
				formCrop: this.$('#form-event'),
				imgCrop: this.$('#img-event-tocrop'),
				previewImg: this.$('#event-preview-tocrop'),
				uploaderImg: this.$('#uploader-event-image'),
				templateImgUploader: 'qq-img-uploader-crop-template',
                btnToCrop: this.$('#btn-to-crop'),
				configImg: {
					maxWidthImg : 780 * 4,
					maxHeightImg : 520 * 4,
					minWidthImg : 780,
					minHeightImg : 520
				},
				uploadding: {
					inputName: 'file',
					endpoint: document.url + Route.route('file.temp'),
					customHeaders: {
						'X-CSRF-TOKEN': $('meta[name="csrf-token"]').attr('content'),
						'X-XSRF-TOKEN': window.Misc.getCsrf().getCookie('XSRF-TOKEN')
					},
					params: {
						'_token': $('meta[name="csrf-token"]').attr('content')
					}
				},
                messages: window._tp.messages,
				cropping: {
					endpoint: document.url + Route.route('file.crop'),
					params: {}
				},
				extraDropzones: [this.$('#image-crop-event')],
				// Events handlers
				callbacks: {
					onLoadImg: function ($uploaderImg, id, name) {

						window.Misc.setSpinner( $uploaderImg );
					},
					onCompleteLoad: function ($uploaderImg, id, name, res) {
						$uploaderImg.find('.qq-uploader').css( {'border': 'none'} );

						window.Misc.removeSpinner({
							'wrap': $uploaderImg,
							'direct': false
						});

                        if(res.success){
                            window.Misc.showAlertBox({
                                text: 'La imagen ha sido cargada correctamente, por favor recortela antes de enviar el formulario!!',
                                type: 'info'
                            });
                        }
					},
					onCropping: function (jcrop_img) {
						window.Misc.setSpinner( this.$element.find('.iuc__content-image-to-crop') );
					},
					onCropComplete: function (jcrop_img, resp, jqXHR) {
						// response success or error
						var confCrop = {},
							type = resp.success ? 'success' : 'alert',
							text = resp.success ?
								(resp.message !== undefined ? resp.message : '')
								: resp.errors;

						if( _.isObject( resp.errors ) ){

							var listError = '<ul>';

							$.each(resp.errors, function(field, item) {
								 listError += '<li>'+ item[0] +'</li>';
							});
							listError += '</ul>';

							text = listError;
						}

						var conf = {
							wrapper: this.$element.find('.iuc__content-image-to-crop'),
							text: text,
							type: type
						};
						confCrop = $.extend({}, _this.configAlert, conf);

						if( resp.success !== undefined ) {
							if( resp.success ){
								_this.model.set('imagen_evento', resp.file_path);
                                _this.$('[name="imagen_evento"]').val(resp.file_path);
                                window.Misc.showAlertBox( confCrop );
							}else{
								window.Misc.showAlertBox( confCrop );
							}
						}

						window.Misc.removeSpinner({
							'wrap': this.$element.find('.iuc__content-image-to-crop'),
							'direct': false
						});
					},
					onCropError: function (jcrop_img, jqXHR, error) {
						var confCrop = {},
							conf = {
								wrapper: this.$element.find('.iuc__content-image-to-crop'),
								text: 'La imagen no puede ser ajustada.',
								type: 'alert',
								close: true
							};

						confCrop = $.extend({}, _this.configAlert, conf);

						window.Misc.removeSpinner({
							'wrap': this.$element.find('.iuc__content-image-to-crop'),
							'direct': false
						});
						window.Misc.showAlertBox( confCrop );
					}
				},
                showMessage: function (message) {
                    return window.Misc.alertDialog({
                        text: message
                    });
				},
				showConfirm: function (message) {
					var promise = new qq.Promise();

                    window.Misc.confirmDialog({
                        text: message,
                        onConfirm: function (notice, result) {
                            return promise.success(result);
                        },
                        onCancel: function () {
                            return promise.failure();
                        }
                    });
					return promise;
				},
				showPrompt: function (message, defaultValue) {
					var promise = new qq.Promise();

                    window.Misc.promptDialog({
                        text: message,
                        prompt_default: defaultValue,
                        onConfirm: function (notice, val) {
                            return promise.success(val);
                        },
                        onCancel: function () {
                            return promise.failure('');
                        }
                    });
					return promise;
				}
			});
		},

        /*
        * New organizer
        */
        onAddOrganizer: function (e) {
            e.preventDefault();
            e.stopPropagation();

            this.modalChannelCategory = new app.FormSampleWindow({
                model: this.organizer,
                parameters: {
                    template: _.template( ($('#form-modal-tpl').html() || '') ),
                    title: 'Agregar organizador'
                }
            });

            this.modalChannelCategory.render();
        },

        onDate: function (e) {
            e.preventDefault();

            var initDate = $(e.target).val();

            $('#fecha_fin_evento').daterangepicker({
                startDate: initDate,
                minDate: initDate,
                singleDatePicker: true,
                locale: {
                    format: 'YYYY-MM-DD'
                }
            });
        },

        // Render participants
        renderParticipants: function () {
            var _this = this;

            this.gridSearchTable = this.$gridSearchTable.DataTable({
                dom:"<'row'<'col-sm-5'i><'col-sm-7'p>>" +
                    "<'row'<'col-sm-12'tr>>" +
                    "<'row'<'col-sm-5'i><'col-sm-7'p>>",
                processing: true,
                serverSide: true,
                language: window.Misc.dataTableES(),
                ajax: {
                    url: window.Misc.urlFull( Route.route('evento.participante.index') ),
                    data: function( data ) {
                        data.codigo_evento = _this.model.get('codigo_evento');
                        data.correo_electronico = _this.$searchEmail.val();
                        data.identificacion_usuario = _this.$searchIdentification.val();
                    }
                },
                columns: [
                    { data: 'nombre_usuario', name: 'nombre_usuario' },
                    { data: 'correo_electronico', name: 'correo_electronico' },
                    { data: 'identificacion_usuario', name: 'identificacion_usuario' },
                    { data: 'movil_usuario', name: 'movil_usuario' }
                ],
                order: [
                    [ 0, 'asc' ]
                ],
                columnDefs: [
                    {
                        targets: 0,
                        className: 'text-capitalize',
                        render: function ( data, type, full, row ) {
                            return '<a href="' + window.Misc.urlFull( Route.route('usuario.show', {usuario: full.codigo_usuario})) + '" title="Ver usuario" style="color:#3FC1A5">' + full.nombre_usuario + '</a>';
                        }
                    },
                    {
                        targets: 4,
                        orderable: false,
                        className: 'text-center',
                        render: function ( data, type, full, row ) {
                            return _this.templateButtonsActionCertificate({ codigo_usuario: full.codigo_usuario, codigo_usuario_evento: full.codigo_usuario_evento });
                        }
                    }
                ]
            });
        },

        // Render assist control
        renderAssistControl: function () {
            var _this = this;

            this.gridSearchTableAssistControl = this.$gridSearchTableAssistControl.DataTable({
                dom:"<'row'<'col-sm-5'i><'col-sm-7'p>>" +
                    "<'row'<'col-sm-12'tr>>" +
                    "<'row'<'col-sm-5'i><'col-sm-7'p>>",
                processing: true,
                serverSide: true,
                language: window.Misc.dataTableES(),
                ajax: {
                    url: window.Misc.urlFull( Route.route('evento.participante.index') ),
                    data: function( data ) {
                        data.codigo_evento = _this.model.get('codigo_evento');
                        data.numero_sesion = _this.$searchSessionNumber.val();
                    }
                },
                columns: [
                    { data: 'nombre_usuario', name: 'nombre_usuario' },
                    { data: 'correo_electronico', name: 'correo_electronico' },
                    { data: 'identificacion_usuario', name: 'identificacion_usuario' },
                    { data: 'movil_usuario', name: 'movil_usuario' },
                    { data: 'asistencia_evento', name: 'asistencia_evento' }
                ],
                order: [
                    [ 0, 'asc' ]
                ],
                columnDefs: [
                    {
                        targets: 0,
                        className: 'text-capitalize',
                        render: function ( data, type, full, row ) {
                            return '<a href="' + window.Misc.urlFull( Route.route('usuario.show', {usuario: full.codigo_usuario})) + '" title="Ver usuario" style="color:#3FC1A5">' + full.nombre_usuario + '</a>';
                        }
                    },
                    {
                        targets: 4,
                        orderable: false,
                        className: 'text-center',
                        render: function ( data, type, full, row ) {

                            if( full.assist_to_event ) {
                                return '<a href="" title="Desmarcar asistencia" class="btn btn-default btn-xs confirm-turn" data-turn="false" data-name="'+full.nombre_usuario+'" data-register="'+full.codigo_usuario_evento+'" data-identifier="'+full.codigo_asistencia_sesion+'"> <i class="fa fa-toggle-on"></i></a>';
                            }else {
                                return '<a href="" title="Marcar asisencia" class="btn btn-default btn-xs confirm-turn" data-turn="true" data-name="'+full.nombre_usuario+'" data-register="'+full.codigo_usuario_evento+'"> <i class="fa fa-toggle-off"></i></a>';
                            }
                        }
                    }
                ]
            });
        },

        // Render guest
        renderGuests: function () {
            var _this = this;

            this.gridSearchTableGuest = this.$gridSearchTableGuest.DataTable({
                dom:"<'row'<'col-sm-5'i><'col-sm-7'p>>" +
                    "<'row'<'col-sm-12'tr>>" +
                    "<'row'<'col-sm-5'i><'col-sm-7'p>>",
                processing: true,
                serverSide: true,
                language: window.Misc.dataTableES(),
                ajax: {
                    url: window.Misc.urlFull( Route.route('evento.usuario.invitacion.index') ),
                    data: function( data ) {
                        data.codigo_evento = _this.model.get('codigo_evento');
                        data.codigo_convocatoria = _this.$searchProgram.val();
                        data.identificacion_usuario_search =_this.$searchIdentificationEntityInvitation.val();
                        data.fecha_nacimiento_usuario = _this.$searchBirthdate.val();
                        data.codigo_nivel_educacion = _this.$searchLevelEducation.val();
                        data.codigo_lista_ocupacion = _this.$searchEmployment.val();
                        data.codigo_ciudad = _this.$searchCity.val();
                        data.codigo_localidad_ciudad = _this.$searchLocations.val();
                        data.codigo_barrio_localidad = _this.$searchZone.val();
                        data.codigo_estrato = _this.$searchStratum.val();
                        data.codigo_tipo_vivienda = _this.$searchHousingType.val();
                        data.jefe_hogar = _this.$searchHeadOfFamily.val();
                        data.codigo_sector_trabajo = _this.$searchWorkSector.val();
                        data.enterprise = _this.$searchEnterprise.val();
                        data.codigo_autodenominacion = _this.$searchSelfDenomination.val();
                        data.codigo_grupo_poblacional = _this.$searchPopulationGroup.val();
                        data.codigo_grupo_comunitario = _this.$searchCommunityGroup.val();
                        data.codigo_grupo_social = _this.$searchSocialGroup.val();
                        data.disability = _this.$searchDisability.val();
                    }
                },
                columns: [
                    { data: 'nombre_usuario', name: 'nombre_usuario' },
                    { data: 'correo_electronico', name: 'correo_electronico' },
                    { data: 'identificacion_usuario', name: 'identificacion_usuario' },
                    { data: 'movil_usuario', name: 'movil_usuario' },
                    { data: 'asistencia_evento', name: 'asistencia_evento' },
                    { data: 'codigo_usuario', name: 'codigo_usuario' }
                ],
                order: [
                    [ 0, 'asc' ]
                ],
                columnDefs: [
                    {
                        targets: 0,
                        className: 'text-capitalize',
                        render: function ( data, type, full, row ) {
                            return '<a href="' + window.Misc.urlFull( Route.route('usuario.show', {usuario: full.codigo_usuario})) + '" title="Ver usuario" style="color:#3FC1A5">' + full.nombre_usuario + '</a>';
                        }
                    },
                    {
                      targets: 4,
                      orderable: false,
                      className: 'text-center',
                      render: function(data, type, full, row) {
                          if( full.invitation_event ) {
                              return '<a href="#" title="Desactivar invitación" class="btn btn-default btn-xs confirm-assist" data-invitation="true" data-turn="true" data-user="'+full.codigo_usuario+'" data-name="'+full.nombre_usuario+'"> <i class="fa fa-toggle-on"></i></a>';
                          }else {
                              return '<a href="#" title="Activar invitación" class="btn btn-default btn-xs confirm-assist" data-invitation="true" data-turn="false" data-user="'+full.codigo_usuario+'" data-name="'+full.nombre_usuario+'"> <i class="fa fa-toggle-off"></i></a>';
                          }
                      }
                    },
                    {
                        targets: 5,
                        visible: false
                    }
                ]
            });
        },

        /**
        * confirm assist
        */
        onConfirmAssist: function (e) {
            e.preventDefault();

            this.eventBenefitsAssitList = new app.EventBenefitsList();
            this.eventAssistControlModel = new app.EventAssistControlModel();

            var _this = this,
                data = {
                    turn: $(e.currentTarget).attr('data-turn'),
                    codigo_evento: this.model.get('codigo_evento'),
                    nombre_usuario: $(e.currentTarget).attr('data-name'),
                    codigo_usuario_evento: $(e.currentTarget).attr('data-register')
                },
                sessionNumber = $(e.currentTarget).parents().find('#numero_sesion').val();

            if(_.isEmpty(sessionNumber)){
                var config = {
                    'text': 'Debes seleccionar una sesión',
                    'type': 'alert'
                };
                _.extend( _this.configAlert, config );
                window.Misc.showAlertBox(_this.configAlert);

                return;
            }

            if(data.turn == 'true'){
                data['codigo_sesion_evento'] = sessionNumber;

                this.acceptConfirm = new app.ConfirmWindow({
                    model: this.eventAssistControlModel.set(data),
                    parameters: {
                        template: this.templateConfirm( data ),
                        titleConfirm: "Confirmación",
                        onConfirm: function () {
                            _this.eventAssistControlModel.save(data, {
                                success: function (model, resp) {

                                    // response success or error
                                    var type = resp.success ? 'success' : 'alert',
                                        text = resp.success ?
                                            (resp.message !== undefined ? resp.message : '...')
                                            : resp.errors;

                                    if( _.isObject( resp.errors ) ){

                                        var listError = '<ul>';

                                        $.each(resp.errors, function(field, item) {
                                            listError += '<li>'+ item[0] +'</li>';
                                        });
                                        listError += '</ul>';

                                        text = listError;
                                    }

                                    //complete proccess
                                    if( resp.success !== undefined ){
                                        if( resp.success ){
                                            _this.gridSearchTableAssistControl.ajax.reload();
                                            window.Misc.showAlertBox({
                                                text: resp.message,
                                                type: 'success',
                                                closeTime: 5000
                                            });
                                        }else{
                                            window.Misc.showAlertBox({
                                                text: resp.error,
                                                type: 'alert',
                                                closeTime: 5000
                                            });
                                        }
                                    }
                                }
                            });
                        }
                    }
                });
                this.acceptConfirm.render();
            }

            if(data.turn == 'false'){
                if( this.acceptConfirm instanceof Backbone.View ) {
                    this.acceptConfirm.stopListening();
                    this.acceptConfirm.undelegateEvents();
                }

                data['codigo_asistencia_sesion'] = $(e.currentTarget).attr('data-identifier');

                this.acceptConfirm = new app.ConfirmWindow({
                    model: this.eventAssistControlModel.set(data),
                    parameters: {
                        template: this.templateConfirmRemove( data ),
                        titleConfirm: "Confirmación",
                        onConfirm: function () {
                            _this.eventAssistControlModel.destroy({
                                success: function (model, resp) {

                                    // response success or error
                                    var type = resp.success ? 'success' : 'alert',
                                        text = resp.success ?
                                            (resp.message !== undefined ? resp.message : '...')
                                            : resp.errors;

                                    if( _.isObject( resp.errors ) ){

                                        var listError = '<ul>';

                                        $.each(resp.errors, function(field, item) {
                                             listError += '<li>'+ item[0] +'</li>';
                                        });
                                        listError += '</ul>';

                                        text = listError;
                                    }

                                    //complete proccess
                                    if( resp.success !== undefined ){
                                        if( resp.success ){
                                            _this.gridSearchTableAssistControl.ajax.reload();
                                            window.Misc.showAlertBox({
                                                text: resp.message,
                                                type: 'success',
                                                closeTime: 5000
                                            });
                                        }else{
                                            window.Misc.showAlertBox({
                                                text: resp.error,
                                                type: 'alert',
                                                closeTime: 5000
                                            });
                                        }
                                    }
                                }
                            });
                        }
                    }
                });
                this.acceptConfirm.render();
            }
        },

        onConfirmInvitation: function(e) {
            e.preventDefault();

            this.eventParticipantModel = new app.EventParticipantModel();

            var _this = this,
                data = {
                    turn: $(e.currentTarget).data('turn'),
                    codigo_usuario: $(e.currentTarget).data('user'),
                    nombre_usuario: $(e.currentTarget).data('name'),
                    invitation: $(e.currentTarget).data('invitation') ? true : false,
                    codigo_evento: this.model.get('codigo_evento')
                };


            this.acceptConfirm = new app.ConfirmWindow({
                model:this.eventParticipantModel.set(data),
                parameters: {
                    template: data.turn && data.invitation ? this.templateRemoveInvitation : data.turn ? this.templateConfirm( data ) : this.templateConfirmSendUsersInvitationAll( data ),
                    titleConfirm: "Confirmación",
                    onConfirm: function () {
                        _this.eventParticipantModel.save(data, {
                            success: function (model, resp) {

                                // response success or error
                                var type = resp.success ? 'success' : 'alert',
                                    text = resp.success ?
                                        (resp.message !== undefined ? resp.message : '...')
                                        : resp.errors;

                                if( _.isObject( resp.errors ) ){

                                    var listError = '<ul>';

                                    $.each(resp.errors, function(field, item) {
                                        listError += '<li>'+ item[0] +'</li>';
                                    });
                                    listError += '</ul>';

                                    text = listError;
                                }

                                //complete proccess
                                if( resp.success !== undefined ){
                                    if( resp.success ){
                                        _this.gridSearchTableGuest.ajax.reload();
                                        window.Misc.showAlertBox({
                                            text: resp.message,
                                            type: 'success',
                                            closeTime: 5000
                                        });
                                    }else{
                                        window.Misc.showAlertBox({
                                            text: resp.errors,
                                            type: 'alert',
                                            closeTime: 5000
                                        });
                                    }
                                }
                            }
                        });
                    }
                }
            });
            this.acceptConfirm.render();
        },

        /**
        * confirm invitation remove
        */
        onInvitationRemove: function (e) {
            e.preventDefault();

            this.eventParticipantModel = new app.EventParticipantModel();

            var _this = this,
                data = {
                    turn: $(e.currentTarget).attr('data-turn'),
                    action: $(e.currentTarget).attr('data-action'),
                    codigo_evento: this.model.get('codigo_evento'),
                    user_name: $(e.currentTarget).attr('data-name'),
                    codigo_usuario: $(e.currentTarget).attr('data-register')
                };

            if(data.turn == 'false'){
                data.codigo_usuario_evento = $(e.currentTarget).attr('data-remove');

                if( this.removeConfirmInvitation instanceof Backbone.View ) {
                    this.removeConfirmInvitation.stopListening();
                    this.removeConfirmInvitation.undelegateEvents();
                }

                this.removeConfirmInvitation = new app.ConfirmWindow({
                    model: _this.eventParticipantModel.set( data ),
                    parameters: {
                        template: this.templateConfirmInvitation( data ),
                        titleConfirm: "Confirmación",
                        onConfirm: function () {

                            _this.eventParticipantModel.destroy({
                                success: function (model, resp) {

                                    // response success or error
                                    var type = resp.success ? 'success' : 'alert',
                                        text = resp.success ?
                                            (resp.message !== undefined ? resp.message : '...')
                                            : resp.errors;

                                    if( _.isObject( resp.errors ) ){

                                        var listError = '<ul>';

                                        $.each(resp.errors, function(field, item) {
                                                listError += '<li>'+ item[0] +'</li>';
                                        });
                                        listError += '</ul>';

                                        text = listError;
                                    }

                                    //complete proccess
                                    if( resp.success !== undefined ){
                                        if( resp.success ){
                                            _this.gridSearchTableGuest.ajax.reload();
                                            window.Misc.showAlertBox({
                                                text: resp.message,
                                                type: 'success',
                                                closeTime: 5000
                                            });
                                        }else{
                                            window.Misc.showAlertBox({
                                                text: resp.error,
                                                type: 'alert',
                                                closeTime: 5000
                                            });
                                        }
                                    }
                                }
                            });
                        }
                    }
                });
                this.removeConfirmInvitation.render();
            }
        },

        /**
         *
         * Modal cre benefit
         */
        onModalBenefitCreate: function(e) {
            e.preventDefault();
            e.stopPropagation();

            this.modalCreateBenefit = new app.FormSampleWindow({
                model: this.benfit,
                parameters: {
                    template: _.template( ($('#create-benefit-event-tpl').html() || '') ),
                    title: 'Crear beneficio'
                }
            });

            this.modalCreateBenefit.render();
		},

        /**
         * Search participants
         * @param {*} e
         */
        search: function(e) {
            e.preventDefault();
            this.gridSearchTable.ajax.reload();
        },

        /**
         * Clear param of search from participants
         * @param {*} e
         */
        clear: function(e) {
            e.preventDefault();

            this.$searchEmail.val('');
            this.$searchIdentification.val('');

            this.gridSearchTable.ajax.reload();
        },

        /**
         * Search assist control
         * @param {*} e
         */
        searchAssistControl: function (e) {
            e.preventDefault();
            this.gridSearchTableAssistControl.ajax.reload();
        },

        /**
         * Clear param of search from assist control
         * @param {*} e
         */
        clearAssistControl: function (e) {
            e.preventDefault();

            this.$searchSessionNumber.select2('val', '');
            this.gridSearchTableAssistControl.ajax.reload();
        },

        /**
         * Clear param of search from user
         * @param {*} e
         */
        clearUserInvitation: function (e) {
            e.preventDefault();

            this.$searchProgram.select2('val', '');
            this.$searchEntityInvitation.val('');
            this.$searchIdentificationEntityInvitation.val('');
            // this.$searchBirthdate.val('');
            // this.$searchLevelEducation.val('');
            // this.$searchEmployment.val('');
            // this.$searchCity.select2('val', '');
            // this.$searchLocations.val('');
            // this.$searchZone.val('');
            // this.$searchStratum.val('');
            // this.$searchHousingType.val('');
            // this.$searchHeadOfFamily.val('');
            // this.$searchWorkSector.val('');
            // this.$searchEnterprise.val('');
            // this.$searchSelfDenomination.val('');
            // this.$searchPopulationGroup.val('');
            // this.$searchCommunityGroup.val('');
            // this.$searchSocialGroup.val('');
            // this.$searchDisability.val('');
            this.gridSearchTableGuest.ajax.reload();
        },

        clearUserResponsable: function(e) {
            this.$searchUserResponsableName.val('');
            this.$searchIdentificationUserResponsable.val('');

            this.gridSearchTableUserResponsable.ajax.reload();
        },

        /**
         * Search user
         * @param {*} e
         */
        searchUserInvitation: function (e) {
            e.preventDefault();
            if ((this.$searchProgram.val() != null ) || (this.$searchIdentificationEntityInvitation.val() != '')) {
                this.$sendInvitationAll.show();
            } else if (this.$searchProgram.val() == '' || this.$searchIdentificationEntityInvitation.val() == '') {
                this.$sendInvitationAll.hide();
            }

            this.gridSearchTableGuest.ajax.reload();
        },

        onAddUserResponsable: function(e) {
          e.preventDefault();

          var _this = this,
              attributes = {};
          attributes.codigo_evento = this.model.get('codigo_evento');
          attributes.responsable = true;
          attributes.identification_responsable = this.$searchIdentificationUserResponsable.val();

          this.model.save(attributes, { patch: true, success: function () {
                  _this.gridSearchTableUserResponsable.ajax.reload();
              }
          });
        },

        onCertificate: function(e) {
          e.preventDefault(e);

          var _this = this,
              attributes = {};

          attributes.codigo_usuario = $(e.currentTarget).data('user');
          attributes.codigo_usuario_evento = $(e.currentTarget).data('user-event');
          attributes.codigo_evento = this.model.get('codigo_evento');
          attributes.certificate = true;

          window.Misc.setSpinner( this.$('#section-content') );

            $.ajax({
                method: 'POST',
                url: window.Misc.urlFull( Route.route( 'evento.certificado') ),
                data: attributes
            }).done(function(resp) {
                var _this = this;
                

                window.Misc.removeSpinner({
                    wrap: $('#section-content'),
                    direct: false
                });
    
                // response success or error
                var type = resp.success ? 'success' : 'alert',
                    text = resp.success ?
                            (resp.message !== undefined ? resp.message : '...')
                                : resp.errors;

                console.log(resp.errors);
    
                if( _.isObject( resp.errors ) ) {
    
                    var listError = '<ul>';
    
                    $.each(resp.errors, function(field, item) {
                         listError += '<li>'+ item[0] +'</li>';
                    });
                    listError += '</ul>';
    
                    text = listError;
                }
    
                var conf = {
                    'text': text,
                    'type': type
                };
                _.extend(_this.configAlert, conf);
    
                //complete proccess
                if( resp.success !== undefined ) {
                    if( resp.success ){
                        window.Misc.showAlertBox(_this.configAlert);
    
                        if(resp.redirect){
                            window.Misc.redirect( app.AppRouter.navigate( Route.route('evento.edit',{evento: _this.model.get('codigo_evento')}) ) );
                        }
                    }else {
                        window.Misc.showAlertBox(_this.configAlert);
                        return false;
                    }
                }
            }.bind(this));

        },

        /**
         * Send user invitation all
         */
        sendUserInvitationAll: function (e) {
            e.preventDefault();

            this.eventParticipantModel = new app.EventParticipantModel();

            var _this = this,
                data_table = this.gridSearchTableGuest.rows().data(),
                data = [],
                dataUsers = [],
                userCode = "",
                codigo_evento = this.$('.btn-send-user-invitation-all').attr('data-event');

            data['codigo_evento'] = codigo_evento;


            if (data_table.length > 1) {
                $.map(data_table, function(item) {
                    dataUsers.push(item.codigo_usuario);
                });

                data['codigos_usuarios'] = dataUsers;
            } else {
                $.map(data_table, function(item) {
                    userCode = item.codigo_usuario
                });

                data['codigo_usuario'] = userCode;
            }


            if( this.sendUsersInvitationAll instanceof Backbone.View ) {
                this.sendUsersInvitationAll.stopListening();
                this.sendUsersInvitationAll.undelegateEvents();
            }

            this.sendUsersInvitationAll = new app.ConfirmWindow({
                model: this.eventParticipantModel.set( data ),
                parameters: {
                    template: this.templateConfirmSendUsersInvitationAll( data ),
                    titleConfirm: "Confirmación",
                    onConfirm: function () {

                        _this.eventParticipantModel.save(data, {
                            success: function (model, resp) {

                                // response success or error
                                var type = resp.success ? 'success' : 'alert',
                                    text = resp.success ?
                                        (resp.message !== undefined ? resp.message : '...')
                                        : resp.errors;

                                if( _.isObject( resp.errors ) ){

                                    var listError = '<ul>';

                                    $.each(resp.errors, function(field, item) {
                                            listError += '<li>'+ item[0] +'</li>';
                                    });
                                    listError += '</ul>';

                                    text = listError;
                                }

                                //complete proccess
                                if( resp.success !== undefined ){
                                    if( resp.success ){
                                        _this.gridSearchTableGuest.ajax.reload();
                                        window.Misc.showAlertBox({
                                            text: resp.message,
                                            type: 'success',
                                            closeTime: 5000
                                        });
                                    }else{
                                        window.Misc.showAlertBox({
                                            text: resp.error,
                                            type: 'alert',
                                            closeTime: 5000
                                        });
                                    }
                                }
                            }
                        });
                    }
                }
            });
            this.sendUsersInvitationAll.render();
        }
    });
})(jQuery, this, this.document);

/**
* Class EventListView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.EventListView = Backbone.View.extend({

        el: '#events-content',
        template: _.template( ($('#event-list-tpl').html() || '') ),
        templateConfirm: _.template( ($('#confirm-event-tpl').html() || '') ),
        templateButtonsAction: _.template( ($('#buttons-action-tpl').html() || '') ),
        events: {
            'click .btn-search': 'search',
            'click .btn-clear': 'clear',
            'click .success': 'onModalConfirm',
            'click .danger': 'onModalConfirm'
        },
        parameters: {
            dataFilter: {}
        },

        /**
         * Constructor Method
         */
        initialize : function(opts) {
            //
        },

        /*
         * Render View Element
         */
        render: function() {

            var attributes = {};
            this.$el.html( this.template(attributes) );

            // Initialize attributes
            this.$eventListSearchTable  = this.$('#event-list-search-table');
            this.$searchNombre          = this.$('#nombre_evento');
            this.$searchState           = this.$('#codigo_estado');
            this.$formFilters           = this.$('#form-event-filter');

            // overwrite model id attribute
            this.referenceViews();
        },

        /**
         * reference to views
         */
        referenceViews: function () {

            var _this = this;
            this.eventListSearchTable = this.$eventListSearchTable.DataTable({
                dom:"<'row'<'col-sm-5'i><'col-sm-7'p>>" +
                "<'row'<'col-sm-12'tr>>" +
                "<'row'<'col-sm-5'i><'col-sm-7'p>>",
                processing: true,
                serverSide: true,
                language: window.Misc.dataTableES(),
                ajax: {
                    url: window.Misc.urlFull( Route.route('evento.index') ),
                    data: function( data ) {
                        data.nombre_evento   = _this.$searchNombre.val();
                        data.codigo_estado  = _this.$searchState.val();
                    },
                },
                columns: [
                    { data: 'nombre_evento',    name: 'nombre_evento'  },
                    { data: 'fecha_evento',    name: 'fecha_evento'  }
                ],
                order: [
                    [ 1, 'desc' ]
                ],
                columnDefs: [
                    {
                        targets: 0,
                        render: function ( data, type, full, row ) {
                            return '<a href="' + window.Misc.urlFull(Route.route('evento.edit', {evento: full.codigo_evento}) ) + '" title="Ver evento" style="color:#3FC1A5">'+full.nombre_evento+'</a>';
                        }
                    },
                    {
                        targets: 2,
                        width: '10%',
                        orderable: false,
                        className: 'text-center',
                        render: function ( data, type, full, row ) {
                            return _this.templateButtonsAction( {full: full} );
                        }
                    }
                ],
                fnRowCallback: function( row, data ) {
                    if ( data.codigo_estado == window._tp.getState['inactive'] ) {
                        $(row).find('.green').attr( "class", "glyphicon glyphicon-remove red" );
                        $(row).find('.success').attr( "title", "Activar evento" );
                    }if(data.codigo_estado == window._tp.getState['active']){
                        $(row).find('.red').attr( "class", "glyphicon glyphicon-ok green" );
                    }
                }
            });
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
             window.Misc.setSpinner( this.$gridSearchTable );
        },

        search: function(e) {
            e.preventDefault();
            this.eventListSearchTable.ajax.reload();
        },

        clear: function(e) {
            e.preventDefault();

            this.$searchState.val('');
            this.$searchNombre.val('');

            this.eventListSearchTable.ajax.reload();
        },

        // Modal confirm
        onModalConfirm: function (e) {
            e.preventDefault();
            this.eventModel = new app.EventModel();
            this.listenToOnce( this.eventModel, 'request', this.loadSpinner );

            var _this = this,
                action = $(e.currentTarget).attr('data-action'),
                event_name = $(e.currentTarget).attr('data-name'),
                data = {
                    'codigo_evento': $(e.currentTarget).data('id'),
                    'change_state': true
                };

            if( this.acceptConfirm instanceof Backbone.View ) {
                this.acceptConfirm.stopListening();
                this.acceptConfirm.undelegateEvents();
            }

            this.acceptConfirm = new app.ConfirmWindow({
                parameters: {
                    template: this.templateConfirm({
                        action : action,
                        event_name: event_name
                    }),
                    titleConfirm: "Confirmación",
                    onConfirm: function () {
                        _this.eventModel.save(data, {wait: true, patch: true,
                            success: function (model, resp) {
                                // complete proccess
                                window.Misc.removeSpinner({
                                    'wrap': _this.$el,
                                    'direct': false
                                });

                                // response success or error
                                var type = resp.success ? 'success' : 'alert',
                                    text = resp.success ?
                                        (resp.message !== undefined ? resp.message : '...')
                                        : resp.errors;

                                if( _.isObject( resp.errors ) ){

                                    var listError = '<ul>';

                                    $.each(resp.errors, function(field, item) {
                                         listError += '<li>'+ item[0] +'</li>';
                                    });
                                    listError += '</ul>';

                                    text = listError;
                                }

                                var config = {
                                    'text': text,
                                    'type': type
                                }
                                confCrop =  $.extend({}, _this.configAlert, config);

                                //complete proccess
                                if( resp.success !== undefined ){
                                    if( resp.success ){
                                        window.Misc.showAlertBox( confCrop );
                                        _this.eventListSearchTable.ajax.reload( null, false );
                                    }else{
                                        window.Misc.showAlertBox( confCrop );
                                    }
                                }
                            }
                        });
                    }
                }
            });

            this.acceptConfirm.render();
        }
    });

})(jQuery, this, this.document);

/**
* Class EventOrganizerListView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

	app.EventOrganizerListView = Backbone.View.extend({
        tagName: 'li',
        templateThemeCourse: _.template( ($('#item-organizers-tpl').html() || '') ),
        templateConfirm: _.template( ($('#confirm-remove-organizer-tpl').html() || '') ),
		events: {
            'click .remove-theme': 'onModalConfirm'
		},
		parameters: {
		   //
		},

		/**
		* Constructor Method
		*/
		initialize : function(opts) {

			// extend parameters
			if(!_.isUndefined(opts) && _.isObject(opts.parameters))
				this.parameters = $.extend({}, this.parameters, opts.parameters);

			// Events Listener
			this.listenTo( this.model, 'change', this.render );
            this.listenTo( this.model, 'remove', this.remove );
            this.listenTo( this.model, 'sync', this.responseServer);
		},

		// view render
		render : function () {
			var attributes = this.model.toJSON();
			this.$el.html( this.templateThemeCourse(attributes) );

			return this;
		},

        /**
		* fires libraries js and functions
		*/
        ready: function () {
            // init component
            if( typeof window.initComponent.configEllipsis == 'function' ){
                window.initComponent.configEllipsis();
            }
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
            window.Misc.setSpinner( this.$el );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {

            window.Misc.removeSpinner({
                wrap: this.$el,
                direct: false
            });
        },

        /**
        * remove DOM element
        */
        remove: function () {
            this.$el.fadeOut('fast', function() {
                this.$el.remove();
            }.bind(this));
        },

        /*
        * Modal Confirm
        */
        onModalConfirm: function (e) {
            e.preventDefault();
            e.stopPropagation();

            var _this = this;

            if( this.acceptConfirm instanceof Backbone.View ) {
                this.acceptConfirm.stopListening();
                this.acceptConfirm.undelegateEvents();
            }

            this.acceptConfirm = new app.ConfirmWindow({
                model: this.model,
                parameters: {
                    template: this.templateConfirm,
                    titleConfirm: "Confirmación",
                    onConfirm: function () {
                        this.model.destroy({
                            success: function (model, resp) {
                                // complete proccess
                                window.Misc.removeSpinner({
                                    'wrap': this.$el,
                                    'direct': false
                                });

                                // response success or error
                                var type = resp.success ? 'success' : 'alert',
                                    text = resp.success ?
                                        (resp.message !== undefined ? resp.message : '...')
                                        : resp.errors;

                                if( _.isObject( resp.errors ) ){

                                    var listError = '<ul>';

                                    $.each(resp.errors, function(field, item) {
                                         listError += '<li>'+ item[0] +'</li>';
                                    });
                                    listError += '</ul>';

                                    text = listError;
                                }

                                //complete proccess
                                if( resp.success !== undefined ){
                                    if( resp.success ){
                                        window.Misc.showAlertBox({
                                            text: resp.message,
                                            type: 'success',
                                            closeTime: 5000
                                        });
                                    }else{
                                        window.Misc.showAlertBox({
                                            text: resp.error,
                                            type: 'alert',
                                            closeTime: 5000
                                        });
                                    }
                                }
                            }
                        });
                    }
                }
            });
            this.acceptConfirm.render();
        }
	});

})(jQuery, this, this.document);

/**
* Class EventOrganizerView extends of Backbone View
* @author TuProyecto || Desarrolladora : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.EventOrganizerView = Backbone.View.extend({
        template: _.template( ($('#item-organizers-tpl').html() || '') ),
        events: {
            'submit #form-add-organizers-event' : 'onAddOrganizerToEvent',
        },
        parameters: {
            dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {
            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) )
                this.parameters = $.extend({}, this.parameters, opts.parameters);

            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 20000,
                'speedOpen': 500,
                'speedClose': 500
            };

            // Reference to elements
            this.$wrapperEventOrganizers = this.$('.to_do');

            // Events Listener
			this.listenTo( this.collection, 'add', this.addOne );
			this.listenTo( this.collection, 'reset', this.addAll );
			this.listenTo( this.collection, 'sync', this.responseServer);
            this.listenTo( this.collection, 'request', this.loadSpinner );
        },

        /*
        * Render View Element
        */
        render: function() {
            this.$formAddOrganizers = this.$('#form-add-organizers-event');
        },

        /**
		* Render view comment by model
		* @param Object eventOrganizer Model instance
		*/
		addOne: function (eventOrganizer) {

            var view = new app.EventOrganizerListView({
				model: eventOrganizer
			});

			this.$wrapperEventOrganizers.append( view.render().el );
		},

        /**
		* Render all view Course of the collection
		*/
		addAll: function () {
			this.$wrapperEventOrganizers.html('');
			this.collection.forEach( this.addOne, this );
		},

        /**
        * add new development activity
        */
        onAddOrganizerToEvent: function (e) {
            e.preventDefault();

            var _this = this,
                data = window.Misc.formToJson(this.$formAddOrganizers);
                data['codigo_evento'] = this.model.get('codigo_evento');

            if(data.codigo_patrocinador){
                this.collection.create(data, {wait: true, success: function(model, resp, opts){

                    window.Misc.removeSpinner({
                        'wrap': this.$el,
                        'direct': false
                    });

                    // response success or error
                    var type = resp.success ? 'success' : 'alert',
                        text = resp.success ?
                            (resp.message !== undefined ? resp.message : '...')
                            : resp.errors;

                    if( _.isObject( resp.errors ) ){

                        var listError = '<ul>';

                        $.each(resp.errors, function(field, item) {
                             listError += '<li>'+ item[0] +'</li>';
                        });
                        listError += '</ul>';

                        text = listError;
                    }

                    var config = {
                        'text': text,
                        'type': type
                    }
                    _.extend(_this.configAlert, config);

                    //complete proccess
                    if( resp.success !== undefined ){
                        if( resp.success ){
                            window.Misc.showAlertBox( _this.configAlert );
                            this.resetFields();
                        }else{
                            this.collection.remove(model);
                            window.Misc.showAlertBox( _this.configAlert );
                        }
                    }
                }.bind(this)});
            }else{
                window.Misc.showAlertBox( {text: 'Debe seleccionar un organizador', type: 'alert'} );
            }
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
            window.Misc.setSpinner( this.$el );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {

            //complete proccess
            window.Misc.removeSpinner({
                'wrap': this.$el,
                'direct': false
            });
        },

        /**
		* reset form fields
		* @param parentForm Element
		*/
		resetFields: function (parentForm) {
			// reset inputs
            this.$('#codigo_patrocinador').select2('val', '');
		}
   });

})(jQuery, this, this.document);

/**
* Class EventSeoView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.EventSeoView = Backbone.View.extend({
        el: '#tab_general',
        events: {
            'submit #form-event-seo-general': 'addEventSeo'
        },
        parameters: {
            codigo_contenido: null
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {
            _.bindAll(this, 'beforeRender', 'render', 'afterRender');

            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) ){
                this.parameters = $.extend({}, this.parameters, opts.parameters);
            }

            //Init Attribute
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };

            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });

            // Events listener custom
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );
        },

        /*
        * Render View Element
        */
        render: function() {
            // Initialize attributes
            this.$tags_evento = this.$('#tags_evento');

            if(this.model.id){
                this.referenceViews();
            }
        },

        /**
        * Fires before of run render function
        */
        beforeRender: function () {
            //
        },

        /**
        * Fires before of run render function
        */
        afterRender: function () {
            this.renderTagsPost();
        },

        /**
        * reference to views
        */
        referenceViews: function () {
            //
        },

        /*
         * Add event seo
        */
        addEventSeo: function (e) {
            e.preventDefault();

            var data = window.Misc.formToJson( e.target );
            data.seo = true;
            data.seo_general = true;
            data.update_tags = true;

            this.model.save( data, {patch: true, wait: true} );
        },

        /**
        * Init Tags Input
        */
        renderTagsPost: function () {

            this.$tags_evento.tagsInput({
                'autocomplete_url': document.url + Route.route('tag.index'),
                'autocomplete': { selectFirst:true, width:'300px', autoFill:true },
                'height': 'auto',
                'width': '100%',
                'interactive': true,
                'defaultText': 'Agrega una etiqueta',
                'removeWithBackspace' : true,
                'minChars' : 1,
                'placeholderColor' : '#666666'
            });
        }
   });

})(jQuery, this, this.document);

/**
* Class EventSessionsItemView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.EventSessionsItemView = Backbone.View.extend({
        tagName: 'li',
        className: 'dd-item dd3-item',
        template: _.template( ($('#item-sessions-tpl').html() || '') ),
        templateConfirm: _.template( ($('#confirm-session-event-tpl').html() || '') ),
        events: {
            'click .edit-session': 'onEdit',
            'click .success': 'onModalConfirm',
            'click .danger': 'onModalConfirm'
        },
		parameters: {
		   //
		},
        /**
        * Constructor Method
        */
        initialize: function (opts) {
            // extends parameters
            if( opts !== undefined && _.isObject(opts.parameters) ) {
                this.parameters = _.extend({}, this.parameters, opts.parameters);
            }

            this.$el.data('codigo_sesion_evento', this.model.get('codigo_sesion_evento'));
            this.$el.data('numero_sesion', this.model.get('numero_sesion'));

            // Events Listener
			this.listenTo( this.model, "change", this.render );
        },

        /*
        * Render View Element
        */
        render: function () {

            var attributes = this.model.toJSON();
			this.$el.html( this.template(attributes) );

            return this;
        },

        /*
        * Modal edit content
        */
        onEdit: function (e) {
            e.preventDefault();

            this.eventSessionsWindow = new app.EventSessionsWindow({
                model: this.model,
                parameters: {
                    data:{
                        codigo_evento: this.model.get('codigo_evento'),
                    }
                }
            });
            this.eventSessionsWindow.render();
        },

        /*
        * Modal Confirm
        */
        onModalConfirm: function (e) {
            e.preventDefault();
            e.stopPropagation();

            var _this = this,
                action = $(e.currentTarget).attr('data-action'),
                event_name = $(e.currentTarget).attr('data-name'),
                data = {
                    'codigo_sesion_evento': $(e.currentTarget).data('id'),
                    'change_state': true
                };

            if( this.acceptConfirm instanceof Backbone.View ) {
                this.acceptConfirm.stopListening();
                this.acceptConfirm.undelegateEvents();
            }

            this.acceptConfirm = new app.ConfirmWindow({
                model: this.model,
                parameters: {
                    template: this.templateConfirm({
                        action : action,
                        event_name: event_name
                    }),
                    titleConfirm: "Confirmación",
                    onConfirm: function () {
                        this.model.save(data, {wait: true,
                            success: function (model, resp) {
                                // complete proccess
                                window.Misc.removeSpinner({
                                    'wrap': _this.$el,
                                    'direct': false
                                });

                                // response success or error
                                var type = resp.success ? 'success' : 'alert',
                                    text = resp.success ?
                                        (resp.message !== undefined ? resp.message : '...')
                                        : resp.errors;

                                if( _.isObject( resp.errors ) ){

                                    var listError = '<ul>';

                                    $.each(resp.errors, function(field, item) {
                                         listError += '<li>'+ item[0] +'</li>';
                                    });
                                    listError += '</ul>';

                                    text = listError;
                                }

                                var config = {
                                    'text': text,
                                    'type': type
                                }
                                confCrop =  $.extend({}, _this.configAlert, config);

                                //complete proccess
                                if( resp.success !== undefined ){
                                    if( resp.success ){
                                        window.Misc.showAlertBox( confCrop );
                                    }else{
                                        window.Misc.showAlertBox( confCrop );
                                    }
                                }
                            }
                        });
                    }
                }
            });

            this.acceptConfirm.render();
        },
    });

})(jQuery, this, this.document);

/**
* Class EventSessionsListView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.EventSessionsListView = Backbone.View.extend({
        events: {
            'change .dd': 'onGetNestable',
            'click #add-event-session': 'onModalEventSessions'
        },
        parameters: {
            dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {

            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) )
                this.parameters = $.extend({}, this.parameters, opts.parameters);

            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 20000,
                'speedOpen': 500,
                'speedClose': 500
            };

            // Events Listener
            this.listenTo( this.collection, 'change', this.render );
			this.listenTo( this.collection, 'add', this.addSession );
			this.listenTo( this.collection, 'reset', this.addAll );
            this.listenTo( this.collection, 'request', this.loadSpinner );
			this.listenTo( this.collection, 'sync', this.responseServer);

            // Events Listener custome
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );

        },

        /*
        * Render View Element
        */
        render: function() {
            // Reference to elements
            this.$wrapperSessions = this.$('#nestable');
        },

        /**
		* fires libraries js and functions
		*/
        ready: function () {
            if( typeof window.initComponent.configNestable == 'function' ){
                window.initComponent.configNestable();
            }

            if( typeof window.initComponent.validateForm == 'function' ){
                window.initComponent.validateForm();
            }

            if( typeof window.initComponent.configEllipsis == 'function' ){
                window.initComponent.configEllipsis();
            }
        },

        /**
		* Render view comment by model
		* @param Object session Model instance
		*/
		addSession: function (session) {

            var view = new app.EventSessionsItemView({
				model: session
			});

			this.$wrapperSessions.find('ol').append( view.render().el );

		},

        /**
		* Render all view Course of the collection
		*/
		addAll: function () {
			this.$wrapperSessions.html('');
			this.collection.forEach( this.addSession, this );
		},

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
            window.Misc.setSpinner( this.$wrapperSessions );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {

            //complete proccess
            window.Misc.removeSpinner({
                'wrap': this.$el,
                'direct': false
            });
        },

        /*
        * Change position
        */
        onGetNestable: function (e) {
            var _this = this,
                sortedItems = $(e.target).nestable('serialize');
                
            _.each(sortedItems, function (sortItem, indx) {
                sortItem.numero_sesion = indx + 1;
            });

            $.post( window.Misc.urlFull( Route.route('evento.sesion.orden') ), {
                '_token': $('meta[name=csrf-token]').attr('content'),
                data: sortedItems
            }).success( function (resp){

                window.Misc.removeSpinner({
                    wrap: _this.$el,
                    direct: false
                });

                //complete proccess
                if( resp.success !== undefined ) {
                    if( resp.success ){
                        window.Misc.showAlertBox({
                            text: resp.message,
                            type: 'success',
                            closeTime: 5000
                        });

                        // Sort new collection
                        _this.collection.set(sortedItems, {merge:true, add:false, remove:false});
                    }else {
                        window.Misc.showAlertBox({
                            text: resp.errors,
                            type: 'alert',
                            closeTime: 5000
                        });

                        // Sort initial collection
                        _this.addAll();
                    }
                }
            });
        },

        /**
        * Modal event Sessions
        */
        onModalEventSessions: function (e) {
            e.preventDefault();

            //  Event session model
            this.sessionModel = new app.SessionModel();

            this.listenToOnce( this.sessionModel, 'change:codigo_evento', function (model) {
                this.collection.add(model);
            });
            this.eventSessionsWindow = new app.EventSessionsWindow({
                model: this.sessionModel,
                parameters: {
                    data:{
                        codigo_evento: this.model.get('codigo_evento'),
                        fecha_evento: this.model.get('fecha_evento'),
                        fecha_fin_evento: this.model.get('fecha_fin_evento')
                    }
                }
            });
            this.eventSessionsWindow.render();
        }
   });

})(jQuery, this, this.document);

/**
* Class FormCreateEditView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.FormCreateEditView = Backbone.View.extend({
        el: '#form-content',
        formVersionsTpl: _.template( $('#form-versions-tpl').html() || '' ),
        formPaginationTpl: _.template( $('#form-pagination-tpl').html() || '' ),
        templateActions: _.template( ( $('#actions-question-tpl').html()  || '' ) ),
        formPaginationTypeTpl: _.template( $('#form-questions-edit-tpl').html() || '' ),
        templatePage: _.template( $('#container-pages-tpl').html() || ''),
        events: {
            'click .round-button': 'onModalNewVersion',
            'submit #form-survey': 'addSurvey',
            'select2:select #codigo_version_encuesta': 'onChangeFormVersion',
            'click .add-group': 'onCreateGroup',
            'click .add-question' : 'onCreateQuestion',
            'click .add-page': 'onAddPages',
            'click .edit-group': 'onEditGroup',
            'click .remove-group': 'onDeleteGroup',
        },
        parameters: {
            pages: [],
            action: false,
        },

        /**
        * Constructor Method
        */
        initialize: function(opts){
            _.bindAll(this, 'beforeRender', 'render', 'afterRender');

            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) ) {
                this.parameters = $.extend({}, this.parameters, opts.parameters);
            }

            //Init Attribute
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };

            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });

            // reference to elements
            this.$contentx = this.$('.content-x');
            this.$formCreate = this.$('#form-survey');
            this.$pagination = this.$('#pagination');
            this.$paginationForm = this.$('#pagination-form');
            this.$versionContent = this.$('#form-versions-content');
            this.$wrapperImgToCrop = this.$('#wrap-article-uploader-tocrop');

            // Intance new model
            this.formVersionModel = new app.FormVersionModel();
            this.formQuestionGroupModel = new app.FormQuestionGroupModel();
            this.PageModel = Backbone.Model.extend({ idAttribute: 'pagina_grupo_pregunta' });
            this.formQuestion = new app.FormQuestionModel();
            this.formPages = new app.PagesModel();

            //Instance new collection
            this.formQuestionsList = new app.FormQuestionsList();
            this.formQuestionGroup = new app.FormQuestionGroupsList();
            this.pageList = new app.PageList();
            this.formQuestionList = new app.FormQuestionsList();

            // Events Listener
            this.listenTo( this.model, 'change:codigo_encuesta', this.referenceViews );
            this.listenTo( this.model, 'request', this.loadSpinner );
            this.listenTo( this.model, 'sync', this.responseServer );
            this.listenTo( this.formVersionModel, "change", this.onChangeVersion );
            // this.listenTo( this.formQuestionGroup, "sync", this.referenceViews );
            // this.listenTo( this.formQuestionsList, 'change', this.onRenderListGroup );

            this.on( 'edit', this.onViewModal );
            this.on( 'create', this.onAddGroup );

            // Events listener custom
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );
        },

        /*
        * Render View Element
        */
        render: function() {
            //
        },

        /**
        * Fires before of run render function
        */
        beforeRender: function () {
            //
        },

        /**
        * Fires before of run render function
        */
        afterRender: function () {
            this.ready();

            // render uploader and cropper of image
            this.setImgUploaderCrop();
        },

        /**
        * fires libraries js
        */
        ready: function () {
            var _this = this;

            if( typeof window.initComponent.colorpickerTrigger == 'function' ){
                window.initComponent.colorpickerTrigger();
            }

            if( typeof window.initComponent.icheckTrigger == 'function' ){
                window.initComponent.icheckTrigger();
            }

            if(typeof window.initComponent.select2Trigger == 'function' ){
                window.initComponent.select2Trigger();
            }

            // input mask
            this.$(":input").inputmask();
        },

        referenceElements: function () {
            this.$formQuestions = this.$('#form-questions');
            this.$wrapperPages = this.$('#content-pages');
            this.$wrapperQuestions = this.$('#content-questions');
        },

        // Render new version
        onChangeVersion: function (version) {
            var data = {
                change_version: true,
                formulario: version.get('codigo_encuesta'),
                codigo_version_encuesta: version.get('codigo_version_encuesta')
            };

            this.formQuestionsList.remove(this.model.get('preguntas'));
            this.model.save(data, {wait: true, patch: true});
        },

        /**
        * reference to views
        */
        referenceViews: function (model) {
            var attributes = model.toJSON();

            this.$versionContent.html( this.formVersionsTpl(attributes) );

            // Pagination

            if (this.parameters.action == false) {
                this.onPagination(model);
            } else {
                this.onPaginationCreate(model);
            }

            this.ready();
        },

        // On Pagination without Create

        onPagination: function(model) {
            var attributes = model.toJSON();

            this.formQuestionGroup.set(this.model.get('agrupaciones'));
            this.formQuestionsList.set(this.model.get('preguntas'));

            var view = new app.FormPagesList({
              el: '#pagination',
              model: model,
              collection: this.pageList,
              parameters: {
                data: attributes
              }
            });

            this.pageList.reset(attributes);

            view.render();
        },

        // On Pagination Create

        onPaginationCreate: function(model) {
            var attributes = model.toJSON();

            var view = new app.FormPagesList({
                el: '#pagination',
                model: model,
                collection: this.pageList,
                parameters: {
                    data: attributes
                }
            });

            view.render();
        },

        // Select version
        onChangeFormVersion: function (e) {
            e.preventDefault();

            this.onModalChangeVersion({
                change_version: true,
                formulario: this.model.get('codigo_encuesta'),
                codigo_version_encuesta: $(e.target).find('option:selected').val()
            });
        },


        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
            window.Misc.setSpinner( this.$contentx );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {

            window.Misc.removeSpinner({
                wrap: this.$contentx,
                direct: false
            });

            // response success or error
            var type = resp.success ? 'success' : 'alert',
                text = resp.success ?
                        (resp.message !== undefined ? resp.message : '...')
                            : resp.errors;

            if( _.isObject( resp.errors ) ) {

                var listError = '<ul>';

                $.each(resp.errors, function(field, item) {
                     listError += '<li>'+ item[0] +'</li>';
                });
                listError += '</ul>';

                text = listError;
            }

            var conf = {
                'text': text,
                'type': type
            };
            _.extend(this.configAlert, conf);

            //complete proccess
            if( resp.success !== undefined ) {
                if( resp.success ){
                    window.Misc.showAlertBox(this.configAlert);
                    this.referenceViews(model);
                    if(resp.redirect){
                       window.Misc.redirect( app.AppRouter.navigate( Route.route('formulario.edit',{formulario: this.model.get('codigo_encuesta')}) ) );
                    }
                }else {
                    window.Misc.showAlertBox(this.configAlert);
                    return false;
                }
            }
        },

        /*
         * Add survey
        */
        addSurvey: function (e) {
            e.preventDefault();

            var data = window.Misc.formToJson( e.target );
            this.parameters.action = true;

            this.model.save( data, {wait: true} );
        },

        // ===============================================================
		//              start of image uploader crop
		// ===============================================================

		/**
		* set image uploader crop
		*/
		setImgUploaderCrop: function () {

			var _this = this;

			this.$wrapperImgToCrop.imageUploaderCrop({
				formCrop: this.$('#form-survey'),
				imgCrop: this.$('#img-form-tocrop'),
				previewImg: this.$('#form-preview-tocrop'),
				uploaderImg: this.$('#uploader-form-image'),
				templateImgUploader: 'qq-img-uploader-crop-template',
                btnToCrop: this.$('#btn-to-crop'),
				configImg: {
					maxWidthImg : 780 * 4,
					maxHeightImg : 520 * 4,
					minWidthImg : 780,
					minHeightImg : 520
				},
				uploadding: {
					inputName: 'file',
					endpoint: document.url + Route.route('file.temp'),
					customHeaders: {
						'X-CSRF-TOKEN': $('meta[name="csrf-token"]').attr('content'),
						'X-XSRF-TOKEN': window.Misc.getCsrf().getCookie('XSRF-TOKEN')
					},
					params: {
						'_token': $('meta[name="csrf-token"]').attr('content')
					}
				},
				cropping: {
					endpoint: document.url + Route.route('file.crop'),
					params: {}
				},
				extraDropzones: [this.$('#image-crop-form')],
				// Events handlers
				callbacks: {
					onLoadImg: function ($uploaderImg, id, name) {

						window.Misc.setSpinner( $uploaderImg );
					},
					onCompleteLoad: function ($uploaderImg, id, name, res) {
						$uploaderImg.find('.qq-uploader').css( {'border': 'none'} );

						window.Misc.removeSpinner({
							'wrap': $uploaderImg,
							'direct': false
						});

                        if(res.success){
                            window.Misc.showAlertBox({
                                text: 'La imagen ha sido cargada correctamente, por favor recortela antes de enviar el formulario!!',
                                type: 'info'
                            });
                        }
					},
					onCropping: function (jcrop_img) {
						window.Misc.setSpinner( this.$element.find('.iuc__content-image-to-crop') );
					},
					onCropComplete: function (jcrop_img, resp, jqXHR) {
						// response success or error
						var confCrop = {},
							type = resp.success ? 'success' : 'alert',
							text = resp.success ?
								(resp.message !== undefined ? resp.message : '')
								: resp.errors;

						if( _.isObject( resp.errors ) ){

							var listError = '<ul>';

							$.each(resp.errors, function(field, item) {
								 listError += '<li>'+ item[0] +'</li>';
							});
							listError += '</ul>';

							text = listError;
						}

						var conf = {
							wrapper: this.$element.find('.iuc__content-image-to-crop'),
							text: text,
							type: type
						};
						confCrop = $.extend({}, _this.configAlert, conf);

						if( resp.success !== undefined ) {
							if( resp.success ){
								_this.model.set('imagen_encuesta', resp.file_path);
                                _this.$('[name="imagen_encuesta"]').val(resp.file_path);
                                window.Misc.showAlertBox( confCrop );
							}else{
								window.Misc.showAlertBox( confCrop );
							}
						}

						window.Misc.removeSpinner({
							'wrap': this.$element.find('.iuc__content-image-to-crop'),
							'direct': false
						});
					},
					onCropError: function (jcrop_img, jqXHR, error) {
						var confCrop = {},
							conf = {
								wrapper: this.$element.find('.iuc__content-image-to-crop'),
								text: 'La imagen no puede ser ajustada.',
								type: 'alert',
								close: true
							};

						confCrop = $.extend({}, _this.configAlert, conf);

						window.Misc.removeSpinner({
							'wrap': this.$element.find('.iuc__content-image-to-crop'),
							'direct': false
						});
						window.Misc.showAlertBox( confCrop );
					}
				},
                messages: window._tp.messages,
                showMessage: function (message) {
                    return window.Misc.alertDialog({
                        text: message
                    });
				},
				showConfirm: function (message) {
					var promise = new qq.Promise();

                    window.Misc.confirmDialog({
                        text: message,
                        onConfirm: function (notice, result) {
                            return promise.success(result);
                        },
                        onCancel: function () {
                            return promise.failure();
                        }
                    });
					return promise;
				},
				showPrompt: function (message, defaultValue) {
					var promise = new qq.Promise();

                    window.Misc.promptDialog({
                        text: message,
                        prompt_default: defaultValue,
                        onConfirm: function (notice, val) {
                            return promise.success(val);
                        },
                        onCancel: function () {
                            return promise.failure('');
                        }
                    });
					return promise;
				}
			});
		},

        // Open modal new version
        onModalNewVersion: function (e) {
            e.preventDefault();
            e.stopPropagation();

            this.modalFormVersion = new app.FormSampleWindow({
                model: this.formVersionModel,
                parameters: {
                    title: 'Agregar versión',
                    codigo_encuesta: this.model.get('codigo_encuesta'),
                    template: _.template( ($('#form-modal-tpl').html() || '') )
                }
            });

            this.modalFormVersion.render();
        },

        // Open modal change version
        onModalChangeVersion: function (data) {
            this.modalChangeVersion = new app.ConfirmWindow({
                model: this.model,
                parameters: {
                    titleConfirm: "Confirmación",
                    codigo_encuesta: this.model.get('codigo_encuesta'),
                    template: _.template( ($('#form-modal-change-version-tpl').html() || '') ),
                    onConfirm: function () {
                        this.formQuestionsList.remove(this.model.get('preguntas'));
                        this.model.save(data, {wait: true, patch: true});
                    }.bind(this)
                }
            });

            this.modalChangeVersion.render();
        },

        // onAddGroupNew: function (e) {
        //     e.preventDefault();
        //
        //     this.onAddGroup(this.formQuestionGroupModel);
        // },

        // Open modal view add group
        // onAddGroup: function (model, collection, data) {
        onAddGroup: function (e) {
            e.preventDefault();
            // this.formQuestionGroup.add(model);

            this.modalFormGroup = new app.FormWindow({
                model: this.formQuestionGroupModel,
                collection: this.formQuestionGroup,
                parameters: {
                    title: 'Agregar grupo',
                    template: _.template( ($('#form-modal-group-tpl').html() || '') ),
                    data: {
                        codigo_encuesta: this.model.get('codigo_encuesta'),
                        pagina_grupo_pregunta: $(e.currentTarget).attr('data-page'),
                        codigo_version_encuesta: $('#codigo_version_encuesta').find('option:selected').val()
                    },
                }
            });

            this.modalFormGroup.render();
        },

        // Add question
        onAddQuestion: function (e) {
            e.preventDefault();
            e.stopPropagation();

            // Intance new model
            this.formQuestionModel = new app.FormQuestionModel();
            this.onViewModal(this.formQuestionModel, {codigo_pregunta_encuesta: $(e.currentTarget).attr('data-question'), codigo_grupo_pregunta_encuesta: $(e.currentTarget).attr('data-group')}, this.parameters.view);
        },

        // View modal by questions
        onViewModal: function (model, data) {
            var codigo_pregunta_encuesta = '',
                codigo_grupo_pregunta_encuesta = model.get('codigo_grupo_pregunta_encuesta');

            if(!_.isUndefined(data)){
                codigo_pregunta_encuesta = data.codigo_pregunta_encuesta;
                codigo_grupo_pregunta_encuesta = data.codigo_grupo_pregunta_encuesta;
            }

            if ( this.modalQuestionForm instanceof Backbone.View ){
                this.modalQuestionForm.stopListening();
                this.modalQuestionForm.undelegateEvents();
            }

            this.modalQuestionForm = new app.QuestionFormWindow({
                model: model,
                collection: this.formQuestionsList,
                parameters: {
                    data: {
                        codigo_encuesta: this.model.get('codigo_encuesta'),
                        codigo_pregunta_encuesta: codigo_pregunta_encuesta,
                        codigo_grupo_pregunta_encuesta: codigo_grupo_pregunta_encuesta,
                        codigo_version_encuesta: $('#codigo_version_encuesta').find('option:selected').val(),
                    },
                    view: this,
                }
            });
            this.modalQuestionForm.render();
        },

        onCreateGroup: function (e) {
            e.preventDefault();

            if ( this.modalFormGroup instanceof Backbone.View ){
                this.modalFormGroup.stopListening();
                this.modalFormGroup.undelegateEvents();
            }

            this.formQuestionGroupModel.clear().set(this.formQuestionGroupModel.defaults);
            this.modalFormGroup = new app.FormWindow({
                model: this.formQuestionGroupModel,
                collection: this.formQuestionGroup,
                parameters: {
                    title: 'Agregar grupo',
                    template: _.template( ($('#form-modal-group-tpl').html() || '') ),
                    data: {
                        codigo_encuesta: this.model.get('codigo_encuesta'),
                        pagina_grupo_pregunta: $(e.currentTarget).attr('data-page'),
                        num_page: $(e.currentTarget).attr('data-numpage'),
                        codigo_version_encuesta: $('#codigo_version_encuesta').find('option:selected').val(),
                        update: false,
                    },
                    page: $(e.target).data('page'),
                }
            });

            this.modalFormGroup.render();
        },

        onCreateQuestion: function(e) {
            e.preventDefault();

            if ( this.modalQuestionForm instanceof Backbone.View ){
                this.modalQuestionForm.stopListening();
                this.modalQuestionForm.undelegateEvents();
              }

            this.modalQuestionForm = new app.QuestionFormWindow({
                model: this.formQuestion,
                collection: this.formQuestionsList,
                parameters: {
                    group: $(e.currentTarget).data('group'),
                    page: $(e.currentTarget).data('page'),
                    version: $('#codigo_version_encuesta').find('option:selected').val(),
                    encuesta: this.model.get('codigo_encuesta'),
                },
           });

            this.modalQuestionForm.render();
        },

        onAddPages: function(e) {
            e.preventDefault();

            var attributes = this.model.toJSON(),
                _this = this;

            var page = 0;
            if (!this.parameters.pages.length) {
                if (attributes.paginas.length) {
                    for (var i = 1; i <= attributes.paginas.length; i++) {
                        _this.parameters.pages.push(1);
                    }
                    this.parameters.pages.push(1);
                } else {
                    this.parameters.pages.push(1);
                }
                page = this.parameters.pages.length;
            } else {
                this.parameters.pages.push(1);
                page = this.parameters.pages.length;
            }

            this.formPages.clear().set(this.formPages.defaults);
            this.formPages.save( {codigo_encuesta: attributes.codigo_encuesta, page: page}, {wait: true, success: function(model) {
                var view = new app.FormPagesList({
                    el: '#pagination',
                    model: model,
                    parameters: {
                        page: page,
                        data: {
                            codigo_encuesta: attributes.codigo_encuesta,
                        }
                    }
                });
    
                view.stopListening();
                view.onAddPages();
             }
            });
        },

        onEditGroup: function(e) {
            e.preventDefault();

            var group = $(e.currentTarget).data('group');

            this.formQuestionGroup.fetch({ data: { grupo: group }, success: function(model) {

                   var modelJSON = model.models[0].toJSON();

                    if ( this.modalFormGroup instanceof Backbone.View ){
                        this.modalFormGroup.stopListening();
                        this.modalFormGroup.undelegateEvents();
                    }

                    this.modalFormGroup = new app.FormWindow({
                        model: model.models[0],
                        parameters: {
                            title: 'Actualizar grupo',
                            template: _.template( ($('#form-modal-group-tpl').html() || '') ),
                            data: {
                                codigo_version_encuesta: $('#codigo_version_encuesta').find('option:selected').val(),
                                group: group,
                                codigo_encuesta: modelJSON.codigo_encuesta,
                                update: true,
                            },
                        }
                    });

                    this.modalFormGroup.render();
                }
            });
        },

        onDeleteGroup: function(e) {
		     e.preventDefault();

		     var _this = this, group = $(e.currentTarget).data('group');

            if ( this.modalFormGroup instanceof Backbone.View ){
                this.modalFormGroup.stopListening();
                this.modalFormGroup.undelegateEvents();
            }

            this.modalFormGroup = new app.FormWindow({
                model: this.formQuestionGroupModel,
                parameters: {
                    title: 'Eliminar grupo',
                    template: _.template( ($('#confirmation-remove-group-tpl').html() || '') ),
                    data: {
                        codigo_version_encuesta: $('#codigo_version_encuesta').find('option:selected').val(),
                        group: group,
                        codigo_encuesta: _this.model.get('codigo_encuesta'),
                        remove: true,
                    },
                }
            });

            this.modalFormGroup.render();
        },
    });
})(jQuery, this, this.document);

/**
* Class FormDetailView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.FormDetailView = Backbone.View.extend({

        el: '#form-content',
        template: _.template( ($('#form-detail-tpl').html() || '') ),
        templateUsersAnswer: _.template( ($('#users-answer-tpl').html() || '') ),
        templateButtonsAction: _.template( ($('#buttons-action-tpl').html() || '') ),
        events: {
            'click .btn-search': 'search',
            'click .btn-clear': 'clear'
        },
        parameters: {
            dataFilter: {},
            tab: 'answers'
        },

        /**
         * Constructor Method
         */
        initialize : function(opts) {
            // extends parameters
            if(!_.isUndefined(opts) && _.isObject(opts.parameters)){
                this.parameters = $.extend({}, this.parameters, opts.parameters);
            }

            // Events Listener
            this.listenTo( this.model, 'change', this.render );
            this.listenTo( this.model, 'sync', this.responseServer );

            // Events Listener custome
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );

        },

        /*
         * Render View Element
         */
        render: function() {

            var attributes = this.model.toJSON();
            this.$el.html( this.template(attributes) );

            this.$('#grid-container').html( this.templateUsersAnswer( this.model.toJSON()) );

            // Initialize attributes
            this.$searchNombre  = this.$('#nombre_usuario');
            this.$formFilters   = this.$('#form-filter-user-answer');
            this.$usersAnswerListSearchTable = this.$('#users-answer-search-table');

            // overwrite model id attribute
            this.renderUsersAnswer();
        },

        /**
         * reference to views
         */
        renderUsersAnswer: function () {

            var _this = this;
            this.usersAnswerListSearchTable = this.$usersAnswerListSearchTable.DataTable({
                dom:"<'row'<'col-sm-5'i><'col-sm-7'p>>" +
                "<'row'<'col-sm-12'tr>>" +
                "<'row'<'col-sm-5'i><'col-sm-7'p>>",
                processing: true,
                serverSide: true,
                language: window.Misc.dataTableES(),
                ajax: {
                    url: window.Misc.urlFull( Route.route('formulario.respuesta.index') ),
                    data: function( data ) {
                        data.survey = _this.model.get('codigo_encuesta');
                        data.nombre_usuario = _this.$searchNombre.val();
                    },
                },
                columns: [
                    { data: 'nombre_usuario', name: 'nombre_usuario' },
                    { data: 'fecha_usuario_encuesta',  name: 'fecha_usuario_encuesta' },
                    { data: 'fecha_fin_usuario_encuesta',  name: 'fecha_fin_usuario_encuesta' },
                    { data: 'nombre_modulo',  name: 'nombre_modulo' },
                    { data: 'nombre_estado',  name: 'nombre_estado' },
                ],
                order: [
                    [ 1, 'desc' ]
                ],
                columnDefs: [
                    {
                        targets: [1, 2],
                        className: 'nowrap'
                    },
                    {
                        targets: 5,
                        width: '10%',
                        orderable: false,
                        className: 'text-center',
                        render: function ( data, type, full, row ) {
                            return _this.templateButtonsAction( {full: full} )
                        }
                    }
                ]
            });
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
             window.Misc.setSpinner( this.$gridSearchTable );
        },

        search: function(e) {
            e.preventDefault();
            this.usersAnswerListSearchTable.ajax.reload();
        },

        clear: function(e) {
            e.preventDefault();

            this.$searchNombre.val('');
            this.usersAnswerListSearchTable.ajax.reload();
        }
    });

})(jQuery, this, this.document);

/**
 * Class FormGroup extends of Backbone View
 * @author TuProyecto || Desarrollador : @backend01
 * @link http://TuProyecto.com
 */

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {
    app.FormGroup = Backbone.View.extend({
        templateGroup: _.template( $('#container-group-tpl').html() || ''),
        templateActionsGroups: _.template( $('#actions-question-tpl').html() || ''),
        events: {
            //
        },
        parameters: {
            //
        },

        /**
         * Constructor Method
         */
        initialize: function(opts){
            _.bindAll(this, 'beforeRender', 'render', 'afterRender', 'addOne');

            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) ) {
                this.parameters = $.extend({}, this.parameters, opts.parameters);
            }

            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });

            // Instance of Models

            this.formQuestionGroupModel = new app.FormQuestionGroupModel();

            // Instance of Collections

            this.formQuestionGroup = new app.FormQuestionGroupsList();

            // Events Listener
            this.listenTo( this.collection, 'add', this.addOne );
            this.listenTo( this.collection, 'reset', this.addAll );
            this.listenTo( this.collection, 'request', this.loadSpinner );
            this.listenTo( this.collection, 'sync', this.responseServer );

        },

        /*
             * Render View Element
            */
        render: function() {
            var attributes = {};
            _.extend(attributes, this.parameters.grupos);
            attributes.editable = true;

            this.$el.html( this.templateGroup( attributes ) );

            return this;
        },

        /**
         * Fires before of run render function
         */
        beforeRender: function () {
            //
        },

        afterRender: function () {
            this.ready();
        },

        /**
         * fires libraries js
         */
        ready: function () {
            var _this = this;

            if( typeof window.initComponent.colorpickerTrigger == 'function' ){
                window.initComponent.colorpickerTrigger();
            }

            if( typeof window.initComponent.icheckTrigger == 'function' ){
                window.initComponent.icheckTrigger();
            }

            if(typeof window.initComponent.select2Trigger == 'function' ){
                window.initComponent.select2Trigger();
            }

            // input mask
            this.$(":input").inputmask();
        },

        addOne: function(model) {
           var attributes = model.toJSON();
           attributes.editable = true;

           this.$el.find('#page_' + model.get('codigo_pagina_encuesta')).children('.container-group').append(this.templateGroup( attributes ));
           this.$el.find('.group_' + model.get('codigo_grupo_pregunta_encuesta')).html(this.templateActionsGroups( { group: model.get('codigo_grupo_pregunta_encuesta'), page: model.get('pagina_grupo_pregunta') } ))
        },

        addAll: function(collection) {
            
            if (collection.length > 0) {
                var group = collection.at(0).toJSON();
                group.editable = true;

                this.$el.find('#group_' + group.codigo_grupo_pregunta_encuesta).children('#title_' + group.codigo_grupo_pregunta_encuesta).children('h2').html('<strong>' + group.nombre_grupo_pregunta_encuesta + '</strong>');

                this.$el.find('.group_' + group.codigo_grupo_pregunta_encuesta).html(this.templateActionsGroups({ group: group.codigo_grupo_pregunta_encuesta, page: group.codigo_pagina_encuesta }));
            }
        },

        onDelete: function(group) {
            if (group) {
                this.$el.find('#group_' + group).remove('');
            }
        },

        loadSpinner: function() {
            // console.log('Load Spinner');
        },

        responseServer: function(model, resp, opts) {
            // console.log('Response server');
        }
    });
})(jQuery, this, this.document);

/**
 * Class FormGroupItem extends of Backbone View
 * @author TuProyecto || Desarrollador : @backend01
 * @link http://TuProyecto.com
 */

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {
    app.FormGroupItem = Backbone.View.extend({
        templateActionQuestion: _.template( $('#actions-question-tpl').html() || ''),
        events: {
            //
        },
        parameters: {
            //
        },

        /**
         * Constructor Method
         */
        initialize: function(opts){
            _.bindAll(this, 'beforeRender', 'render', 'afterRender');

            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) ) {
                this.parameters = $.extend({}, this.parameters, opts.parameters);
            }

            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });
        },

        /*
        * Render View Element
       */
        render: function() {
            this.$el.find('.actions-question-container').html(this.templateActionQuestion( { group: this.parameters.group, page: this.parameters.page } ))
        },

        /**
         * Fires before of run render function
         */
        beforeRender: function () {
            //
        },

        afterRender: function () {
            this.ready();
        },

        /**
         * fires libraries js
         */
        ready: function () {
            var _this = this;

            if( typeof window.initComponent.colorpickerTrigger == 'function' ){
                window.initComponent.colorpickerTrigger();
            }

            if( typeof window.initComponent.icheckTrigger == 'function' ){
                window.initComponent.icheckTrigger();
            }

            if(typeof window.initComponent.select2Trigger == 'function' ){
                window.initComponent.select2Trigger();
            }

            // input mask
            this.$(":input").inputmask();
        },
    });
})(jQuery, this, this.document);

/**
* Class FormListView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.FormListView = Backbone.View.extend({

        el: '#form-content',
        templateConfirm: _.template( ($('#confirm-form-tpl').html() || '') ),
        templateButtonsAction: _.template( ($('#buttons-action-tpl').html() || '') ),
        events: {
            'click .btn-search': 'search',
            'click .btn-clear': 'clear',
            'click .success': 'onModalConfirm',
            'click .danger': 'onModalConfirm'
        },
        parameters: {
            dataFilter: {}
        },

        /**
         * Constructor Method
         */
        initialize : function(opts) {

            // Events Listener custome
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );

        },

        /*
         * Render View Element
         */
        render: function() {

            // Initialize attributes
            this.$formFilters   = this.$('#form-filter');
            this.$searchState   = this.$('#codigo_estado');
            this.$searchNombre  = this.$('#nombre_encuesta');
            this.$formListSearchTable   = this.$('#form-list-search-table');

            // overwrite model id attribute
            this.referenceViews();
        },

        /**
         * reference to views
         */
        referenceViews: function () {

            var _this = this;
            this.formListSearchTable = this.$formListSearchTable.DataTable({
                dom:"<'row'<'col-sm-5'i><'col-sm-7'p>>" +
                "<'row'<'col-sm-12'tr>>" +
                "<'row'<'col-sm-5'i><'col-sm-7'p>>",
                processing: true,
                serverSide: true,
                language: window.Misc.dataTableES(),
                ajax: {
                    url: window.Misc.urlFull( Route.route('formulario.index') ),
                    data: function( data ) {
                        data.nombre_encuesta  = _this.$searchNombre.val();
                        data.codigo_estado  = _this.$searchState.val();
                    },
                },
                columns: [
                    { data: 'nombre_encuesta', name: 'nombre_encuesta' },
                ],
                order: [
                    [ 0, 'asc' ]
                ],
                columnDefs: [
                    {
                        targets: 0,
                        render: function ( data, type, full, row ) {
                            var ucFirst = full.nombre_encuesta.charAt(0).toUpperCase() + full.nombre_encuesta.slice(1);

                            return '<a href="' + window.Misc.urlFull(Route.route('formulario.show', {formulario: full.codigo_encuesta}) ) + '" title="Ver formulario" style="color:#3FC1A5">'+full.nombre_encuesta+'</a>';
                        }
                    },
                    {
                        targets: 1,
                        width: '10%',
                        orderable: false,
                        className: 'text-center',
                        render: function ( data, type, full, row ) {
                            return _this.templateButtonsAction( {full: full} )
                        }
                    }
                ]
            });
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
            window.Misc.setSpinner( this.$gridSearchTable );
        },

        search: function(e) {
            e.preventDefault();
            this.formListSearchTable.ajax.reload();
        },

        clear: function(e) {
            e.preventDefault();

            this.$searchState.val('');
            this.$searchNombre.val('');

            this.formListSearchTable.ajax.reload();
        },

        // Modal confirm
        onModalConfirm: function (e) {
            e.preventDefault();
            this.formModel = new app.FormModel();
            this.listenToOnce( this.formModel, 'request', this.loadSpinner );

            var _this = this,
                action = $(e.currentTarget).attr('data-action'),
                form_name = $(e.currentTarget).attr('data-name'),
                data = {
                    'id': $(e.currentTarget).data('id'),
                    'change_state': true
                };

            if( this.acceptConfirm instanceof Backbone.View ) {
                this.acceptConfirm.stopListening();
                this.acceptConfirm.undelegateEvents();
            }

            this.acceptConfirm = new app.ConfirmWindow({
                parameters: {
                    template: this.templateConfirm({
                        action : action,
                        form_name: form_name
                    }),
                    titleConfirm: "Confirmación",
                    onConfirm: function () {
                        _this.formModel.save(data, {wait: true, patch: true,
                            success: function (model, resp) {
                                // complete proccess
                                window.Misc.removeSpinner({
                                    'wrap': _this.$el,
                                    'direct': false
                                });

                                // response success or error
                                var type = resp.success ? 'success' : 'alert',
                                    text = resp.success ?
                                        (resp.message !== undefined ? resp.message : '...')
                                        : resp.errors;

                                if( _.isObject( resp.errors ) ){

                                    var listError = '<ul>';

                                    $.each(resp.errors, function(field, item) {
                                         listError += '<li>'+ item[0] +'</li>';
                                    });
                                    listError += '</ul>';

                                    text = listError;
                                }

                                var config = {
                                    'text': text,
                                    'type': type
                                }
                                confCrop =  $.extend({}, _this.configAlert, config);

                                //complete proccess
                                if( resp.success !== undefined ){
                                    if( resp.success ){
                                        window.Misc.showAlertBox( confCrop );
                                        _this.formListSearchTable.ajax.reload( null, false );
                                    }else{
                                        window.Misc.showAlertBox( confCrop );
                                    }
                                }
                            }
                        });
                    }
                }
            });

            this.acceptConfirm.render();
        }
    });

})(jQuery, this, this.document);

/**
 * Class FormPagesList extends of Backbone View
 * @author TuProyecto || Desarrollador : @backend01
 * @link http://TuProyecto.com
 */

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {
    app.FormPagesList = Backbone.View.extend({
        templateCreatePagination: _.template( $('#container-btn-pages-tpl').html() || ''),
        templateActions: _.template( $('#actions-group-tpl').html() || ''),
        templatePage: _.template( $('#container-pages-tpl').html() || ''),
        templateActionsGroups: _.template( $('#actions-question-tpl').html() || ''),
        templateOptionsQuestions: _.template( ($('#question-block-options-tpl').html() || '' ) ),
        templateAddOptions: _.template( ($('#actions-sub-question-tpl').html() || '' ) ),
        events: {
            'click .add-page': 'onAddPages',
        },
        parameters: {
            pages: [],
            codigo_encuesta: '',
        },

        /**
         * Constructor Method
         */
        initialize: function(opts){
            _.bindAll(this, 'beforeRender', 'render', 'afterRender');

            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) ) {
                this.parameters = $.extend({}, this.parameters, opts.parameters);
            }

            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });


            // Collections

            this.formQuestionGroup = new app.FormQuestionGroupsList();
            this.formQuestionGroup.fetch({data: {formulario: this.parameters.data.codigo_encuesta}, reset: true});

            this.formQuestionsList = new app.FormQuestionsList();
            this.formQuestionsList.getFirstPage({ reset: true }).then(function() {
                if (!this.parameters.page) {
                    this.FormSubquestions = new app.FormSubquestionsList();
                    this.FormSubquestions.fetch({ data: { codigo_encuesta: this.parameters.data.codigo_encuesta, 'codigo_version_encuesta': $('#codigo_version_encuesta').find('option:selected').val() }, success: function(model) {
                            this.onResetSubQuestions(model);
                        }.bind(this)
                    });
                }
            }.bind(this));



            // Init Wrappers

            this.$titlePagination = $('.title-pagination');

            this.listenTo( this.collection, 'add', this.render );
            this.listenTo( this.collection, 'reset', this.onReset );

            this.listenTo(this.formQuestionGroup, 'reset', this.onResetGroups );

            this.listenTo(this.formQuestionsList, 'reset', this.onResetQuestions );
        },

        /*
       * Render View Element
       */
        render: function() {
            this.$titlePagination.html( this.templateCreatePagination );

            return this;
        },

        /**
         * Fires before of run render function
         */
        beforeRender: function () {
            //
        },

        afterRender: function () {
            this.ready();
        },

        /**
         * fires libraries js
         */
        ready: function () {
            var _this = this;

            if( typeof window.initComponent.colorpickerTrigger == 'function' ){
                window.initComponent.colorpickerTrigger();
            }

            if( typeof window.initComponent.icheckTrigger == 'function' ){
                window.initComponent.icheckTrigger();
            }

            if(typeof window.initComponent.select2Trigger == 'function' ){
                window.initComponent.select2Trigger();
            }

            // input mask
            this.$(":input").inputmask();
        },

        onAddPages: function() {
            var page = this.parameters.page, attributes = this.model.toJSON();

            console.log(attributes);

            this.$el.append(this.templatePage({ pagina: page, codigo_page: attributes.codigo_pagina_encuesta }));

            this.$el.find('.page_' + attributes.codigo_pagina_encuesta).html(this.templateActions( {pagina: page, codigo_page: attributes.codigo_pagina_encuesta } ))
        },

        onAdd: function (model) {
            var page = model.pagina_grupo_pregunta, code_page =  model.codigo_pagina_encuesta;

            this.$el.append(this.templatePage({ pagina: page, codigo_page: code_page }));
            this.$el.find('.page_' + code_page).html( this.templateActions({ pagina: page, codigo_page: code_page }) );
        },

        onReset: function(collection) {
            var paginas = collection.models[0].attributes.paginas;
            this.$el.html('');
            paginas.forEach(this.onAdd, this);
        },

        onAddGroups: function(model) {
            var page = model.get('pagina_grupo_pregunta'), code_page = model.get('codigo_pagina_encuesta'), dataGroup = model.toJSON();

            var view = new app.FormGroup({
                model: model,
                tagName: 'section',
                collection: this.formQuestionGroup,
                parameters: {
                    page: page,
                    grupos: dataGroup,
                }
            });

            this.$el.find('#page_' + code_page).children('.container-group').append(view.render().el);
            this.$el.find('.group_' + dataGroup.codigo_grupo_pregunta_encuesta).html(this.templateActionsGroups( { group: dataGroup.codigo_grupo_pregunta_encuesta, page: dataGroup.codigo_pagina_encuesta } ));
        },

        onResetGroups: function(collection) {

            collection.forEach(this.onAddGroups, this);
        },

        onAddQuestion: function(model) {
            var view = new app.FormQuestion({
               model: model,
               className: 'question_render_' + model.codigo_pregunta_encuesta,
               collection: this.formQuestionsList,
                parameters:{ data: this.parameters.data.preguntas }
            });

            this.$el.find('#page_' + model.codigo_pagina_pregunta_encuesta).children('.container-group').find('#group_' + model.codigo_grupo_pregunta_encuesta).children('.container-questions').append(view.render().el);
            this.$el.find('.question_options_' + model.codigo_pregunta_encuesta).html(this.templateOptionsQuestions( model ));
        },

        onResetQuestions: function() {
            var questions = this.parameters.data.preguntas;

            questions.forEach(this.onAddQuestion, this);
        },

        onAddSubQuestions: function(model) {
            var attributes = model.toJSON();

            var view = new app.FormSubquestion({
                model: model,
                collection: this.FormSubquestions
            });

            this.$el.find('.question_render_' + model.get('cor_codigo_pregunta_encuesta')).append(view.render().el);
            this.$el.find('.subquestion_options_' + model.get('codigo_pregunta_encuesta') ).html(this.templateOptionsQuestions( attributes ));
        },

        onResetSubQuestions: function(collection) {
            console.log('Subpreguntas');
            collection.forEach(this.onAddSubQuestions, this);
        }
    });
})(jQuery, this, this.document);

/**
 * Class FormQuestion extends of Backbone View
 * @author TuProyecto || Desarrollador : @backend01
 * @link http://TuProyecto.com
 */

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {
    app.FormQuestion = Backbone.View.extend({
        templateOpenQuestion: _.template( ($('#form-open-question-tpl').html() || '') ),
        templateSingleQuestion: _.template( ($('#form-single-answer-tpl').html() || '') ),
        templateMultipleQuestion: _.template( ($('#form-multiple-answer-tpl').html() || '') ),
        templateUploadQuestion: _.template( ($('#form-upload-question-tpl').html() || '') ),
        templateMatrizQuestion: _.template( ($('#form-matriz-question-tpl').html() || '') ),
        templateActions: _.template( ( $('#actions-sub-question-tpl').html()  || '' ) ),
        events: {
            'click .edit-question': 'onModalEditQuestion',
            'click .delete-question': 'onModalDeleteQuestion',
        },
        parameters: {
            //
        },

        /**
         * Constructor Method
         */
        initialize: function(opts){
            _.bindAll(this, 'beforeRender', 'render', 'afterRender');

            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) ) {
                this.parameters = $.extend({}, this.parameters, opts.parameters);
            }

            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });

            // Collections

            this.formQuestionsList = new app.FormQuestionsList();

            // Models

            this.FormQuestionModel = new app.FormQuestionModel();

            // Events Listener
            this.listenTo( this.collection, 'add', this.addOne );
            this.listenTo( this.collection, 'reset', this.addAll );
            this.listenTo( this.collection, 'request', this.loadSpinner );
            // this.listenTo( this.collection, 'sync', this.responseServer );
        },

        /*
       * Render View Element
      */
        render: function() {
            var renderQuestion = '';

            switch( parseInt(this.model.tipo_pregunta_encuesta) ) {
                case window._tp.typeQuestionSurvey['open']: renderQuestion = 'templateOpenQuestion'; break;
                case window._tp.typeQuestionSurvey['single']: renderQuestion = 'templateSingleQuestion'; break;
                case window._tp.typeQuestionSurvey['multiple']: renderQuestion = 'templateMultipleQuestion'; break;
                case window._tp.typeQuestionSurvey['upload']: renderQuestion = 'templateUploadQuestion'; break;
                case window._tp.typeQuestionSurvey['matriz']: renderQuestion = 'templateMatrizQuestion'; break;
                default: renderQuestion = 'templateOpenQuestion'; break;
            } 

            this.$el.html(this[renderQuestion]( this.model ));

            return this;
        },

        /**
         * Fires before of run render function
         */
        beforeRender: function () {
            //
        },

        afterRender: function () {
            this.ready();
        },

        /**
         * fires libraries js
         */
        ready: function () {
            var _this = this;

            if( typeof window.initComponent.colorpickerTrigger == 'function' ){
                window.initComponent.colorpickerTrigger();
            }

            if( typeof window.initComponent.icheckTrigger == 'function' ){
                window.initComponent.icheckTrigger();
            }

            if(typeof window.initComponent.select2Trigger == 'function' ){
                window.initComponent.select2Trigger();
            }

            // input mask
            this.$(":input").inputmask();
        },

        addOne: function(model) {
            // var attributes = model.toJSON();
            
            // this.$el.find('#page_' + this.parameters.code_page).children('.container-group').find('#group_' + model.get('codigo_grupo_pregunta_encuesta')).children('.container-questions').append(this.templateOpenQuestion( attributes ));
            // console.log(this.$el.find('#page_' + this.parameters.code_page).children('.container-group').find('#group_' + attributes.codigo_grupo_pregunta_encuesta).children('.codigo_pregunta_' + attributes.codigo_pregunta_encuesta));
            
            // if (this.$el.find('#page_' + this.parameters.code_page).children('.container-group').find('#group_' + attributes.codigo_grupo_pregunta_encuesta).children('.codigo_pregunta_' + attributes.codigo_pregunta_encuesta).length > 0) {
            //     this.$el.find('#page_' + this.parameters.code_page).children('.container-group').find('#group_' + model.get('codigo_grupo_pregunta_encuesta')).children('.container-questions').append(this.templateOpenQuestion( attributes ));
            // }
        },

        addAll: function(model) {

            // model.forEach(this.addOne, this);
        },

        onModalEditQuestion: function(e) {
          e.preventDefault();

          this.FormQuestionModel.clear().set(this.FormQuestionModel.defaults);

          this.FormQuestionModel.fetch({data: {codigo_pregunta_encuesta: $(e.currentTarget).data('question'), codigo_version_encuesta: $('#codigo_version_encuesta').find('option:selected').val(),  edit: true}, success: function(model, resp) {

                if ( this.modalQuestionForm instanceof Backbone.View ){
                    this.modalQuestionForm.stopListening();
                    this.modalQuestionForm.undelegateEvents();
                }

                this.modalQuestionForm = new app.QuestionFormWindow({
                      model: model,
                      collection: this.formQuestionsList,
                      parameters: {
                          data: {
                              codigo_pagina: $(e.currentTarget).data('page'),
                              codigo_pregunta_encuesta: $(e.currentTarget).data('question'),
                              codigo_grupo_pregunta_encuesta: $(e.currentTarget).data('group'),
                              codigo_version_encuesta: $('#codigo_version_encuesta').find('option:selected').val(),
                              update: true
                          },
                          view: this,
                      }
                });
                this.modalQuestionForm.render();
              }
          });

            // var attributes = new Backbone.Model({});
            //
            // attributes.set(this.model);
        },

        onModalDeleteQuestion: function(e) {
          e.preventDefault();

            var question = $(e.currentTarget).data('question'), _this = this;

            // console.log(this.modalFormQuestionDestroy);

            // this.modalFormQuestionDestroy.stopListening();
            // this.modalFormQuestionDestroy.undelegateEvents();   

            this.modalFormQuestionDestroy = new app.FormWindow({
                model: this.FormQuestionModel,
                parameters: {
                    title: 'Eliminar pregunta',
                    template: _.template( ($('#confirmation-remove-question-tpl').html() || '') ),
                    data: {
                        codigo_version_encuesta: $('#codigo_version_encuesta').find('option:selected').val(),
                        question: question,
                        removeQuestion: true,
                    },
                }
            });

            this.modalFormQuestionDestroy.render();
            
            // console.log(this);
        },

        loadSpinner: function() {
            console.log('Load');
        },

        responseServer: function () {
            console.log('Response');
        }
    });
})(jQuery, this, this.document);

/**
 * Class FormQuestionItem extends of Backbone View
 * @author TuProyecto || Desarrollador : @backend01
 * @link http://TuProyecto.com
 */

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {
    app.FormQuestionItem = Backbone.View.extend({
        el: '#pagination',
        templateOptionsQuestions: _.template( ($('#question-block-options-tpl').html() || '' ) ),
        events: {
            'click .edit-question': 'onModalEditQuestion',
            'click .delete-question': 'onModalDeleteQuestion',
        },
        parameters: {
            //
        },

        /**
         * Constructor Method
         */
        initialize: function(opts){
            _.bindAll(this, 'beforeRender', 'render', 'afterRender');

            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) ) {
                this.parameters = $.extend({}, this.parameters, opts.parameters);
            }

            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });

            // Models

            this.FormQuestionModel = new app.FormQuestionModel();

              // Events Listener
              this.listenTo( this.collection, 'add', this.addOne );
              this.listenTo( this.collection, 'reset', this.addAll );
              this.listenTo( this.collection, 'request', this.loadSpinner );
        },

        /*
      * Render View Element
     */
        render: function() {
            // var group = this.parameters.group,
            //     renderQuestion= '',
            //     tp_question = this.parameters.data.tipo_pregunta_encuesta.split("_"),
            //     attributes = {};

            // $.extend(attributes, this.parameters.data);

            // attributes.tipo_campo_pregunta = tp_question[1];
            // attributes.codigo_pregunta_encuesta = 0;

            // switch( parseInt(tp_question[0]) ) {
            //     case window._tp.typeQuestionSurvey['open']: renderQuestion = 'templateOpenQuestion'; break;
            //     case window._tp.typeQuestionSurvey['single']: renderQuestion = 'templateSingleQuestion'; break;
            //     case window._tp.typeQuestionSurvey['multiple']: renderQuestion = 'templateMultipleQuestion'; break;
            //     case window._tp.typeQuestionSurvey['upload']: renderQuestion = 'templateUploadQuestion'; break;
            //     case window._tp.typeQuestionSurvey['matriz']: renderQuestion = 'templateMatrizQuestion'; break;
            //     default: renderQuestion = 'templateOpenQuestion'; break;
            // }

            // this.$el.find('#group_' + group).children('.container-questions').append(this[renderQuestion](attributes));
            // this.$('#question-block-options').html( this.templateQuestionBlockOptions() );

            // this.ready();
            // // return this;

            // console.log('Item');
        },

        /**
         * Fires before of run render function
         */
        beforeRender: function () {
            //
        },

        afterRender: function () {
            this.ready();
        },

        /**
         * fires libraries js
         */

        ready: function () {

            // reload plugins
            if( typeof window.initComponent.icheckTrigger == 'function' ){
                window.initComponent.icheckTrigger();
            }

        },

        addAll: function(model) {
            var attributes = model.models[0].toJSON();
            
            if (attributes.clase_pregunta_encuesta_v1 == 1) {
                var view = new app.FormQuestion({
                    model: attributes,
                });

                this.$el.find('#codigo_pregunta_' + attributes.codigo_pregunta_encuesta).html( view.render().el );
    
                this.$el.find('.question_options_' + attributes.codigo_pregunta_encuesta).html( this.templateOptionsQuestions( attributes ) );
            } else {

                var view = new app.FormSubquestion({
                    model: model.models[0]
                });

                this.$el.find('#codigo_pregunta_' + attributes.codigo_pregunta_encuesta).remove();

                this.$el.find('.question_render_' + attributes.cor_codigo_pregunta_encuesta).append(view.render().el);

                this.$el.find('.subquestion_options_' + attributes.codigo_pregunta_encuesta).html(this.templateOptionsQuestions( attributes ));
            }
            
        },

        addOne: function(model) {
            var attributes = model.toJSON();
            
            console.log(attributes);

            if (!attributes.pregunta_padre) {
                
                var view = new app.FormQuestion({
                    model: attributes,
                    className: 'question_render_' + attributes.codigo_pregunta_encuesta,
                });

                this.$el.find('#page_' + attributes.codigo_pagina_pregunta_encuesta).children('.container-group').find('#group_' + attributes.codigo_grupo_pregunta_encuesta).children('.container-questions').append( view.render().el );
                this.$el.find('.question_options_' + attributes.codigo_pregunta_encuesta).html(this.templateOptionsQuestions( attributes ));
            } else {
                var view = new app.FormSubquestion({
                    model: model
                });

                this.$el.find('#page_' + attributes.codigo_pagina_pregunta_encuesta).children('.container-group').find('#group_' + attributes.codigo_grupo_pregunta_encuesta).children('.container-questions').find('.question_render_' + attributes.pregunta_padre).append(view.render().el);
                this.$el.find('.subquestion_options_' + attributes.codigo_pregunta_encuesta).html(this.templateOptionsQuestions( attributes ));
            }
        
        },

        onModalEditQuestion: function(e) {
            // e.preventDefault();

            // console.log('Entra a Form Question Item');

            // this.FormQuestionModel.clear().set(this.FormQuestionModel.defaults);

            // this.FormQuestionModel.fetch({data: {codigo_pregunta_encuesta: $(e.currentTarget).data('question'), codigo_version_encuesta: $('#codigo_version_encuesta').find('option:selected').val(),  edit: true}, success: function(model, resp) {

            //     if ( this.modalQuestionForm instanceof Backbone.View ){
            //         this.modalQuestionForm.stopListening();
            //         this.modalQuestionForm.undelegateEvents();
            //     }

            //       this.modalQuestionForm = new app.QuestionFormWindow({
            //             model: model,
            //             collection: this.formQuestionsList,
            //             parameters: {
            //                 data: {
            //                     codigo_pagina: $(e.currentTarget).data('page'),
            //                     codigo_pregunta_encuesta: $(e.currentTarget).data('question'),
            //                     codigo_grupo_pregunta_encuesta: $(e.currentTarget).data('group'),
            //                     codigo_version_encuesta: $('#codigo_version_encuesta').find('option:selected').val(),
            //                     update: true
            //                 },
            //                 view: this,
            //             }
            //       });
            //       this.modalQuestionForm.render();
            //     }
            // });
        },

        // onModalDeleteQuestion: function(e) {
        //     e.preventDefault();

        //     var question = $(e.currentTarget).data('question'), _this = this;

        //     if ( this.modalFormQuestionDelete instanceof Backbone.View ){
        //         // console.log('');
        //         this.modalFormQuestionDelete.stopListening();
        //         this.modalFormQuestionDelete.undelegateEvents();
        //     }

        //     this.modalFormQuestionDelete = new app.FormWindow({
        //         model: this.FormQuestionModel,
        //         parameters: {
        //             title: 'Eliminar pregunta',
        //             template: _.template( ($('#confirmation-remove-question-tpl').html() || '') ),
        //             data: {
        //                 codigo_version_encuesta: $('#codigo_version_encuesta').find('option:selected').val(),
        //                 question: question,
        //                 removeQuestion: true,
        //             },
        //         }
        //     });

        //     this.modalFormQuestionDelete.render();
        // },

        onDeleteQuestion: function(model) {
            var attributes = model.toJSON();

            console.log('Eliminando pregunta...');

            if (this.parameters.respDestroy.class_question == 1) {
                this.$el.find('.question_render_' + attributes.codigo_pregunta_encuesta).remove();
            } else {
                this.$el.find('#codigo_pregunta_' + attributes.codigo_pregunta_encuesta).remove();
            }
            
        },

        // Render modal for question
        onModalQuestionEdit: function (e) {
            e.preventDefault();
            e.stopPropagation();

            this.parameters.view.trigger('edit', this.model);
            // this.onViewModal(this.model);
        }

    });

})(jQuery, this, this.document);

/**
 * Class FormSubquestion extends of Backbone View
 * @author TuProyecto || Desarrollador : @backend01
 * @link http://TuProyecto.com
 */

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {
    app.FormSubquestion = Backbone.View.extend({
        templateOpenSubQuestion: _.template( ($('#form-open-subquestion-tpl').html() || '') ),
        templateSubSingleQuestion: _.template( ($('#form-sub-single-answer-tpl').html() || '') ),
        templateMultipleSubQuestion: _.template( ($('#form-multiple-sub-answer-tpl').html() || '') ),
        templateUploadSubQuestion: _.template( ($('#form-upload-subquestion-tpl').html() || '') ),
        templateMatrizSubQuestion: _.template( ($('#form-matriz-subquestion-tpl').html() || '') ),
        templateActions: _.template( ( $('#actions-sub-question-tpl').html()  || '' ) ),
        templateQuestionBlockOptions: _.template( ( $('#question-block-options-tpl').html()  || '' ) ),
        events: {
            //
        },
        parameters: {
            //
        },

        /**
         * Constructor Method
         */
        initialize: function(opts){
            _.bindAll(this, 'beforeRender', 'render', 'afterRender');

            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) ) {
                this.parameters = $.extend({}, this.parameters, opts.parameters);
            }

            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });
        },

        /*
            * Render View Element
        */
        render: function() {
            var attributes = this.model.toJSON();

            switch( parseInt(attributes.tipo_pregunta_encuesta) ) {
                case window._tp.typeQuestionSurvey['open']: renderQuestion = 'templateOpenSubQuestion'; break;
                case window._tp.typeQuestionSurvey['single']: renderQuestion = 'templateSubSingleQuestion'; break;
                case window._tp.typeQuestionSurvey['multiple']: renderQuestion = 'templateMultipleSubQuestion'; break;
                case window._tp.typeQuestionSurvey['upload']: renderQuestion = 'templateUploadSubQuestion'; break;
                case window._tp.typeQuestionSurvey['matriz']: renderQuestion = 'templateMatrizSubQuestion'; break;
                default: renderQuestion = 'templateOpenQuestion'; break;
            }

            this.$el.html(this[renderQuestion]( attributes ));

            return this;
        },

        /**
         * Fires before of run render function
         */
        beforeRender: function () {
            //
        },

        afterRender: function () {
            this.ready();
        },

        /**
         * fires libraries js
         */

        ready: function () {

            // reload plugins
            if( typeof window.initComponent.icheckTrigger == 'function' ){
                window.initComponent.icheckTrigger();
            }

        },
    });
})(jQuery, this, this.document);

/**
 * Class OptionsQuestionsListView extends of Backbone View
 * @author TuProyecto || Desarrollador : @dortegon
 * @link http://TuProyecto.com
 */

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.OptionsQuestionsListView = Backbone.View.extend({
        tagName: 'tr',
        templateOption: _.template( ( $('#field-option-tpl').html()  || '' ) ),
        templateOptionMatriz: _.template( ($('#field-option-matriz-tpl').html() || '' ) ),
        events: {
            'click .btn-inactive': 'onDelete'
        },
        parameters: {
            dataFilter: {}
        },

        /**
         * Constructor Method
         */
        initialize: function (opts) {

            // extends parameters
            if( opts !== undefined && _.isObject(opts.parameters) ){
                this.parameters = _.extend({}, this.parameters, opts.parameters);
            }

            // Events Listeners
            this.listenTo( this.model, 'change', this.render );
        },

        render: function () {
            var attributes = this.model.toJSON();
            if (attributes.matrizOption) {
                this.$el.html( this.templateOptionMatriz(attributes) );
            } else {
                this.$el.html( this.templateOption(attributes) );
            }

            return this;
        },

        // Inactive option question
        onDelete: function (e) {
            e.preventDefault();

            var _this = this, dataOption = $(e.currentTarget).data('option');

            if(dataOption > 10 && !this.model.get('codigo_encuesta')){
                this.model.destroy({wait: true, silent: true,
                    success: function (model, resp) {
                        // complete proccess
                        window.Misc.removeSpinner({
                            'wrap': _this.$el,
                            'direct': false
                        });

                        // response success or error
                        var type = resp.success ? 'success' : 'alert',
                            text = resp.success ?
                                (resp.message !== undefined ? resp.message : '...')
                                : resp.errors;

                        if( _.isObject( resp.errors ) ){

                            var listError = '<ul>';

                            $.each(resp.errors, function(field, item) {
                                listError += '<li>'+ item[0] +'</li>';
                            });
                            listError += '</ul>';

                            text = listError;
                        }

                        var config = {
                            'text': text,
                            'type': type
                        }
                        confCrop =  $.extend({}, _this.configAlert, config);

                        //complete proccess
                        if( resp.success !== undefined ){
                            if( resp.success ){
                                _this.$el.closest('tr').remove();
                                window.Misc.showAlertBox( confCrop );
                            }else{
                                window.Misc.showAlertBox( confCrop );
                            }
                        }
                    }
                });
            }else{
                $(e.target).closest('tr').remove();

                var config = {
                    'text': 'La opción ha sido removida correctamente!!',
                    'type': 'success'
                }
                confCrop =  $.extend({}, _this.configAlert, config);
                window.Misc.showAlertBox( confCrop );
            }
        }
    });

})(jQuery, this, this.document);

/**
* Class ForumCategoriesItemView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.ForumCategoriesItemView = Backbone.View.extend({
        tagName: 'tr',
        template: _.template( ($('#list-assignment-category-tpl').html() || '') ),
        templateConfirm: _.template( ($('#confirm-forum-category-tpl').html() || '') ),
        events: {
            'click .edit': 'onEdit',
            'click .danger': 'onDelete'
        },
        parameters: {
            //
        },

        /**
        * Constructor Method
        */
        initialize: function (opts) {
            if( opts !== undefined && _.isObject(opts.parameters) ){
                this.parameters = _.extend({}, this.parameters, opts.parameters);
            }

            // Events listeners
            this.listenTo(this.model, 'change', this.render);
            this.listenTo(this.model, 'destroy', this.remove);
            this.listenTo(this.model, 'request', this.loadSpinner);
            this.listenTo(this.model, 'sync', this.responseServer);
        },

        /**
        * Render View Element
        */
        render: function () {
            var attributes = this.model.toJSON();

            this.$el.html( this.template(attributes) );

            return this;
        },

        /**
        * remove DOM element
        */
        remove: function () {

            this.$el.fadeOut('fast', function() {
                this.$el.remove();
            }.bind(this));
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function ( target, xhr, opts ) {

            if( target instanceof Backbone.Model ){
                window.Misc.setSpinner( this.$el );
            }
        },

        /**
        * response of the server
        */
        responseServer: function ( target, resp, opts ) {

            window.Misc.removeSpinner({
                wrap: this.$el,
                direct: false
            });
        },

        /**
        * Edit item and send a request to the server
        */
        onEdit: function (e) {
            e.preventDefault();

            var editFormWindow = new app.FormSampleWindow({
                model: this.model,
                parameters: {
                    edit: true,
                    template: _.template( ($('#create-edit-forum-category-tpl').html() || '') ),
                    title: 'Editar categoría'
                }
            });
            editFormWindow.render();
        },

        /**
        * Delete item and send a request to the server
        */
        onDelete: function (e) {
            e.preventDefault();

            var action = $(e.currentTarget).attr('data-action'),
                category_name = $(e.currentTarget).attr('data-name');

            var deleteConfirm = new app.ConfirmWindow({
                model: this.model,
                parameters: {
                    template: this.templateConfirm( {
                        action : action,
                        category_name: category_name
                    } ),
                    titleConfirm: 'Eliminar categoría',
                    callBack: function (respState, resp, dataFilter) {

                        if( respState ) {
                            window.Misc.showAlertBox({
                                text: resp.message !== undefined ? resp.message : '...',
                                type: 'success'
                            });
                        }
                    }
                }
            });
            deleteConfirm.render();
        }
    });

})(jQuery, this, this.document)

/**
* Class ForumCategoriesListView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.ForumCategoriesListView = Backbone.View.extend({
        el: '#forum-category-content',
        tagName: 'table',
        templateResultCount: _.template( ($('#browse-result-count-tpl').html() || '') ),
        events: {
            'click .btn-create': 'onCreate',
            'click .btn-add': 'onAddCategory',
            'click .cancel-action': 'onModalDestroy'
        },
        parameters: {
            dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize : function(opts){

            // Extend options parameters
            if( opts !== undefined && _.isObject(opts.parameters) ){
                this.parameters = _.extend({}, this.parameters, opts.parameters);
            }

            // Initialize attributes
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };

            var _this = this;

            // initialize reference to elements
            this.$formFilter    = this.$('#forum-category');
            this.$wrapPagination    = this.$('.wrap-pagination-category');
            this.$blockFiltersMenu  = this.$('#forum-category-filter-content');
            this.$wrapperAssignmentCategory = this.$('#wrapper-assignment-category');

            // set paginations
			this.$wrapPagination.each(function(index, el) {

				var pagination = new app.Paginator({
					className: 'right pagination tablet-text-right',
					collection: _this.collection,
					parameters: {
						'nameForm': this.$formFilter,
						'data': _.extend(_this.parameters.dataFilter, _this.parameters.data)
					}
				});

				$(el).html( pagination.render().el );

			}.bind(this));

            // set block filter
            this.$blockFiltersMenu.each(function(index, el) {
                var blockFilterMenu = new app.FilterData({
                    el: el,
                    collection: _this.collection,
                    parameters: {
                        'nameForm': _this.$formFilter,
                        'callBackFilter': function (newDataFilter) {
                            _this.getData(_.extend( _.pick(newDataFilter, 'forum_category_name') ), true);
                        },
                        'dataFilter': _.extend( _this.parameters.dataFilter )
                    }
                });
            });

            // Events Listener
            this.listenTo( this.collection, 'add', this.addOne );
            this.listenTo( this.collection, 'reset', this.addAll );
            this.listenTo( this.collection, 'request', this.loadSpinner );
            this.listenTo( this.collection, 'sync', this.responseServer );

             // Events Listener custome
            this.on( 'beforeR